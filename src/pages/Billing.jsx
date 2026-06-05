import { useEffect, useState } from "react";

import API from "../api/axios";
import PageHeader from "../components/PageHeader";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { getApiError } from "../utils/apiError";

const loadRazorpay = () =>
  new Promise((resolve, reject) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }

    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => reject(new Error("Razorpay checkout could not be loaded"));
    document.body.appendChild(script);
  });

const Billing = () => {
  const [loading, setLoading] = useState(false);
  const [paymentState, setPaymentState] = useState(null);
  const { refreshUser, user } = useAuth();
  const toast = useToast();

  useEffect(() => {
    refreshUser();
  }, [refreshUser]);

  const startUpgrade = async () => {
    setLoading(true);
    setPaymentState(null);

    try {
      await loadRazorpay();
      const response = await API.post("/payment/create-order");
      const order = response.data.order;
      const key = import.meta.env.VITE_RAZORPAY_KEY_ID;

      if (!key) {
        throw new Error("VITE_RAZORPAY_KEY_ID is required for Razorpay checkout");
      }

      const checkout = new window.Razorpay({
        amount: order.amount,
        currency: order.currency,
        description: "Teslalab AI Premium Plan",
        key,
        name: "Teslalab AI",
        order_id: order.id,
        prefill: {
          email: user?.email,
          name: user?.name
        },
        handler: async (payment) => {
          try {
            const verifyResponse = await API.post("/payment/verify", payment);
            setPaymentState("success");
            toast.success(verifyResponse.data.message || "Payment successful");
            await refreshUser();
          } catch (error) {
            setPaymentState("failure");
            toast.error(getApiError(error, "Payment verification failed"));
          }
        },
        modal: {
          ondismiss: () => {
            setPaymentState("failure");
            setLoading(false);
          }
        },
        theme: {
          color: "#0f766e"
        }
      });

      checkout.open();
    } catch (error) {
      setPaymentState("failure");
      toast.error(getApiError(error, "Payment failed"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Billing" title="Premium Plan" />

      <section className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-950">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-teal-700 dark:text-teal-300">Premium</p>
              <h2 className="mt-2 text-3xl font-bold text-slate-950 dark:text-white">INR 499</h2>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Unlock premium AI repository scans.</p>
            </div>
            <span className="rounded-md border border-amber-200 bg-amber-50 px-2.5 py-1 text-xs font-bold text-amber-700 dark:border-amber-900 dark:bg-amber-950 dark:text-amber-200">
              {user?.isPremium ? "Active" : "Upgrade"}
            </span>
          </div>

          <button
            disabled={loading || user?.isPremium}
            type="button"
            onClick={startUpgrade}
            className="mt-8 w-full rounded-lg bg-slate-950 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-70 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
          >
            {user?.isPremium ? "Premium active" : loading ? "Starting checkout..." : "Upgrade with Razorpay"}
          </button>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-950">
          <h2 className="text-lg font-semibold text-slate-950 dark:text-white">Payment status</h2>
          <div className="mt-5 rounded-lg bg-slate-50 p-5 dark:bg-slate-900">
            {paymentState === "success" ? (
              <div>
                <p className="text-lg font-bold text-emerald-700 dark:text-emerald-300">Payment successful</p>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Your profile has been refreshed with premium access.</p>
              </div>
            ) : paymentState === "failure" ? (
              <div>
                <p className="text-lg font-bold text-red-700 dark:text-red-300">Payment failed</p>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">No premium change was applied. You can retry the upgrade.</p>
              </div>
            ) : (
              <div>
                <p className="text-lg font-bold text-slate-950 dark:text-white">No recent payment</p>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Checkout status will appear here after an upgrade attempt.</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Billing;

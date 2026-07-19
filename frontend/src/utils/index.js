export function getFriendlyErrorMessage(error) {
  if (!error.response) {
    return "ইন্টারনেট কানেকশন বা সার্ভার সমস্যা। একটু পরে চেষ্টা করুন।";
  }
  const status = error.response.status;
  const msg = error.response.data?.error || error.response.data?.message;

  switch (status) {
    case 400:
      return msg || "Request-এ কিছু ভুল আছে।";
    case 401:
      return "লগইন করা নেই বা session শেষ।";
    case 403:
      return "এই কাজের অনুমতি নেই।";
    case 404:
      return "যা খুঁজছেন তা পাওয়া যায়নি।";
    case 500:
      return "সার্ভারে সমস্যা। একটু পরে চেষ্টা করুন।";
    default:
      return "কিছু একটা ভুল হয়েছে।";
  }
}

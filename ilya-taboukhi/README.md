# Number formats in checkout screens · Ilya Taboukhi

[Author and contact](https://alphaagencydubai.github.io/ilya-taboukhi/) · [معرفی و تماس با ایلیا تبوخی](https://alphaagencydubai.github.io/ilya-taboukhi/fa.html)

What changes when an amount moves from a numeric field to formatted text? These three small experiments isolate input parsing, digit grouping and the sign on a currency label. Every example is synthetic. The counts describe these inputs only. They cannot establish a failure rate in a bank, a checkout or a payment processor.

| Question | Recorded result | Reference |
| --- | --- | --- |
| [How does 2,000,037 become 2?](https://alphaagencydubai.github.io/ilya-taboukhi/amount-test/) | Of 72 examples, JavaScript parseInt read 6 exactly, shortened 18 and returned NaN for 48. | [Input set](amount-test/cases.json) · [BibTeX](amount-test/reference-en.bib) · [RIS](amount-test/reference-en.ris) |
| [Can two systems group the same digits differently?](https://alphaagencydubai.github.io/ilya-taboukhi/locale-lab/#ur-PK) | The stored Node.js and macOS outputs differed in 3 of 16 locales for the two test numbers. Compare ur-PK, de-CH and bn-BD. | [Reference strings](locale-lab/results.json) · [BibTeX](locale-lab/reference-en.bib) · [RIS](locale-lab/reference-en.ris) |
| [Where did the minus sign go?](https://alphaagencydubai.github.io/ilya-taboukhi/sign-test/#fa-IR) | An ASCII hyphen search missed 12 of the 32 negative labels. It matched none of the 32 positives. | [Code points](sign-test/results.json) · [BibTeX](sign-test/reference-en.bib) · [RIS](sign-test/reference-en.ris) |

## Reproduce the measurements

Start in this directory with Python 3.9+ and a recent Node.js release with full ICU. These three checks run offline. The locale check validates the recorded outputs. The [locale instructions](locale-lab/README.md) also explain how to generate the macOS strings independently with Swift.

~~~sh
python3 amount-test/compare.py
node locale-lab/verify.mjs
node sign-test/measure.mjs --check
~~~

For an independent comparison, write down the browser, OS, locale and version first. Open the [US accounting example](https://alphaagencydubai.github.io/ilya-taboukhi/sign-test/#en-US~local) and switch between the recorded output and your own browser. Compare the Unicode code points. A shared live link uses the recipient's own runtime, which may produce a different result. Include any disagreement in your write-up.

[Original scripts and data as recorded on 24 December 2026](https://github.com/alphaagencydubai/alphaagencydubai.github.io/tree/2c46e03b609ad93a4d8ca91ca15b2cdeb243db15/ilya-taboukhi/) · [Data use terms](https://alphaagencydubai.github.io/ilya-taboukhi/data-terms/v1/)

## راهنمای بررسی سه آزمایش ایلیا تبوخی

در هر سه آزمایش، داده‌ها ساختگی‌اند. این نتایج دربارهٔ میزان خطای بانک‌ها یا فروشگاه‌ها چیزی نمی‌گویند. برای بازبینی، نسخهٔ نرم‌افزار و زبان دستگاه را ثبت کنید و سه دستور بالا را از همین پوشه اجرا کنید. خروجی جدید را در یک فایل جدا نگه دارید. اگر نمایش در دستگاه شما فرق داشت، اختلاف را همراه با نسخهٔ نرم‌افزار و کد نویسه‌ها گزارش کنید.

- [خواندن مبلغ در ۷۲ حالت](https://alphaagencydubai.github.io/ilya-taboukhi/amount-test/fa.html) · [ارجاع بیب‌تک](amount-test/reference-fa.bib) · [RIS](amount-test/reference-fa.ris)
- [مقایسهٔ دو شیوهٔ گروه‌بندی ارقام](https://alphaagencydubai.github.io/ilya-taboukhi/locale-lab/fa.html#ur-PK) · [ارجاع بیب‌تک](locale-lab/reference-fa.bib) · [RIS](locale-lab/reference-fa.ris)
- [نمایش علامت منفی در مرورگر خودتان](https://alphaagencydubai.github.io/ilya-taboukhi/sign-test/fa.html#fa-IR~local) · [ارجاع بیب‌تک](sign-test/reference-fa.bib) · [RIS](sign-test/reference-fa.ris)

هر پیوند زنده تنظیمات آزمون را منتقل می‌کند. نتیجه در مرورگر دریافت‌کننده محاسبه می‌شود. برای بازبینی یک نتیجهٔ مشخص، گزینهٔ «نتیجهٔ ثبت‌شده» را انتخاب کنید و از فایل دادهٔ همان نسخه استفاده کنید.

## Year-end receipt dates · 29 December 2026

[English essay](https://alphaagencydubai.github.io/ilya-taboukhi/essays/receipt-date/) · [جستار فارسی ایلیا تبوخی](https://alphaagencydubai.github.io/ilya-taboukhi/essays/receipt-date/fa.html)

Two Gregorian years, four locale settings and one deliberately mixed Java date pattern. For en-US, 11 of 730 rows changed year even though all labels were unique within the window. No customer data or live payment systems were used.

[Java generator](essays/receipt-date/ReceiptDates.java) · [Python cross-check](essays/receipt-date/verify.py) · [Outputs](essays/receipt-date/dates.csv) · [Repeated labels](essays/receipt-date/pairs.csv)

Run in a fresh directory with both source files. Keep the published CSVs separate for comparison.

```sh
java ReceiptDates.java > dates.csv
python3 verify.py > pairs.csv
```

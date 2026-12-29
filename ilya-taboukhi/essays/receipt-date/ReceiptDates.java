import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.time.temporal.WeekFields;
import java.util.Locale;
import java.util.List;

// Run with a JDK: java ReceiptDates.java > dates.csv
// Gregorian test dates only. No timestamps, time zones or customer records.
class ReceiptDates {
  public static void main(String[] args) {
    System.out.println("locale,first_day,min_days,date,calendar_label,mixed_label");
    for (String tag : List.of("fa-IR", "ar-AE", "en-US", "en-GB")) {
      Locale loc = Locale.forLanguageTag(tag);
      WeekFields week = WeekFields.of(loc);
      DateTimeFormatter control = DateTimeFormatter.ofPattern("uuuu-MM-dd", loc);
      DateTimeFormatter mixed = DateTimeFormatter.ofPattern("YYYY-MM-dd", loc);
      String prefix = tag + "," + week.getFirstDayOfWeek() + "," + week.getMinimalDaysInFirstWeek() + ",";
      for (LocalDate day = LocalDate.of(2026,1,1); day.getYear() <= 2027; day = day.plusDays(1)) {
        System.out.println(prefix + day + "," + control.format(day) + "," + mixed.format(day));
      }
    }
  }
}

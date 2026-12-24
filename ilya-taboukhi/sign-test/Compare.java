import java.util.*;
import java.text.*;
import java.nio.charset.StandardCharsets;
import java.io.PrintStream;
class Compare {
 public static void main(String[] args) {
  var out=new PrintStream(System.out,true,StandardCharsets.UTF_8);
  var ccy=Currency.getInstance("IRR");
  for(String tag:"fa-IR ar-AE ar-SA ar-EG ur-PK tr-TR it-IT de-CH en-CA fr-CA fr-FR en-IN bn-BD en-GB en-US ja-JP".split(" ")){
   for(String style:List.of("standard","accounting")){
    var loc=Locale.forLanguageTag(tag+"-u-cf-"+(style.equals("accounting")?"account":"standard")+"-cu-irr");
    if(!"account".equals(loc.getUnicodeLocaleType("cf")) && style.equals("accounting")) throw new Error();
    var nf=NumberFormat.getCurrencyInstance(loc);
    nf.setCurrency(ccy);
    nf.setMinimumFractionDigits(0);
    nf.setMaximumFractionDigits(0);
    if(!nf.getCurrency().equals(ccy)) throw new Error();
    for(long n:List.of(-2000037L,2000037L)){
     String result=nf.format(n);
     out.println(tag+"\t"+style+"\t"+n+"\t"+result);
    }
   }
  }
 }
}

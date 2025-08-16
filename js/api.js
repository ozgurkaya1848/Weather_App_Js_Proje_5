// * BaseUrl

const baseUrl = "https://api.openweathermap.org/data/2.5/weather";

const apiKey = "05ddf0996bb7daaf394e7e8041c67feb" ;




// * Kendisine dışarıdan verilen ülke kodu ile ilgili ülkenin bayrağını return eden fonksiyon

const getFlagUrl=(countryCode)=> `https://flagcdn.com/w80/${countryCode}.png`;

    // * Yukarıda return'le döndürülen Url'nin arkasına yapıştırılan w80 width 80 olsun anlamındadır, api sitesinde o bölümün bayrağın boyutlarına ait olduğu belirtildiğinden biz oraya boyut girdik. Sona eklenen png ise çekilen bayrağın görüntü formatıdır. sonra returnü kaldırıp arrow function'a çevirdik, returnü göremezseniz bunda  dolayı, arrow fuction'da tek satırda return işlemi yapacaksak ne retur kullanmak zorundayız ne de süslü parantez. arrow function'a çevirdiğimizden returnü ve süslü parantezleri kaldırdık.







// * Hava durumu verilerini alan fonksiyon


const getWeather= async (city)=>{

    try {

        // * Api'ya istek at

        const response = await fetch(`${baseUrl}?q= ${city}&units=metric&appid=${apiKey}&lang=tr`)

    // * Yukarıda Api'yı çekeceğimiz open weather sitesinden şehir adı değişkeni olan Api URl sinin base url bölümünü alıp baseUrl isimli bir değikene atadık ve sonra yine yukarıda const getWeather  içerisinde bir fonksiyon yazarak fetch ile çağırdık fakat sonuna ? ve q ekledik bunun nedeni aldığımız Api'ın tamamı aslında https://api.openweathermap.org/data/2.5/weather?q={city name} şeklindedir, ve dinamik olarak şehri bu şekilde aratırız. dışarıdan fonksiyonumuza city parametresi atadık ve bunu ?q= ' e dinamik şekilde eşitledik, ?q= ${city} şeklinde.

    // *&units=metric'i ${city}'in sonuna eklememizin nedeni, inspect kısmını incelediğimizde aldığımız sıcaklığın biriminin farklı olması, open weather'a baktığımızda celcius almamız için api'ı bu şekilde yani,const response = await fetch(`${baseUrl}?q= ${city}&units=metric&appid=${apiKey}`) şeklinde units=metric eklentisi eklenmiş şekilde çekmemiz istendi.

    // * Api isteği yaparken sona &lang= ekledik çünkü api'dan aldığımız description tarzı bölümler ingilizce geliyordu, onu türkçeye çevirme durumu api sitesi openweather'da bu şekilde tarif edildi ve yaptık.


    // * Gelen veriyi Js nesnesine çevir

     const weatherData= await response.json();



    //  * Aşağıda yaptığımız console'a yazdırdığımız response içerisindeki ok değeri true değilse yani istek başarısızsa hata fırlatması içim if yapısını kullandık. Eğer api tarafından bilinmeyen bir şehir girilirse aşağıda istendiği gibi bir hata fırlatılacak

    // * Eğer istek başarısız ise hata fırlat

     if(!response.ok){

        throw new Error("Aratılan şehir bulunamadı");


     }

    

    //  * Elde edilen weatherData'yı return et

   return weatherData;



    // * Api'yı çağırırken hata ihtimalimiz olduğu için fonksiyonun içerisinde try-catch yapısını kullanırız.

    // * Burada apia'dan aldığımız veriyi döndürmemiz lazım bundan dolayı yukarıdaki gibi return kullanırız.
        
    } catch (error) {

        // * Eğer hata olursa bir hata fırlat
        
        throw error;

        // * Throw hata fırlatma konusunda kullanılır. Yukarıda bir hata yakalarsan throwla hata fırlat demek istedik.
    }

   
};

export {getWeather,getFlagUrl};
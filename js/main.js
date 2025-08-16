import { getFlagUrl, getWeather } from "./api.js";
import cities from "./constants.js";
import { displayWeather, elements, hideError, hideLoader, showError, showLoader, updateThemeIcon } from "./ui.js";

// * Aşağıda body elemanına js'de eriştik ve bir değişkene atadık
const body = document.body;

// * Tema attribute

const savedTheme = localStorage.getItem("data-theme") || "light";

// * Yukarıda yapmak istediğimiz bize localstorage'dan bir tema değeri getir, atamadıysak eğer bu tema değeri light olsun

// * Body'e tema attribute'ünü aktar

body.setAttribute("data-theme",savedTheme);

// * Yukarıda body elemanına özellikler atadık.




// * Theme butonuna tıklayınca çalışacak fonksiyon

elements.themeBtn.addEventListener("click",()=>{

// * Mevcut theme'ya eriş

// * getAttribute() atanan bir değeri almayı sağlar

const currentTheme = body.getAttribute("data-theme");



// * Yeni theme'yı belirle

const newTheme=currentTheme=== "light" ? "dark" : "light"

// * Yukarıda anlatılan mevcut theme eğer light ise dark'a çevir, değilse yani darksa light'a çevir demektir. Biz anahtar olarak const kullandığımızdan tekrardan newTheme'a adlı bir değişkene atadık çünkü currenttheme'ya atanan light değeri yukarıda light?dark değiştiricisi yazsakta değişmez, consttur. bundan new Theme yeni değişken.

// * Yeni theme'yı body'ye attribute olarak aktar

body.setAttribute("data-theme",newTheme)

// * body.setAttribute("data-theme",newTheme) burada yapılmak istenen body data-theme özelliğine newTheme özelliğini atamak.

//  * Theme'yı localstorage'a kaydet

localStorage.setItem("data-theme",newTheme);

// * Yukarıda ise localstorage'a data-theme karşılığı olarak newTheme özelliğini geçtik.


// * Iconu güncelle

updateThemeIcon(newTheme);


});



// * Sayfa yüklendiği anda

document.addEventListener("DOMContentLoaded",()=>{

    // * Options oluştur

    createOption(cities);



});



// * Form gönderildiğinde çalışacak fonksiyon



// * Biz eğer console.log parantezi içerisine data yazarsak, inspect kısmında getWeather() parantezi içerisine yazdığımız şehrin verilerini alırız. Biz bayrak belirlemek için bu işi yaptığımızdan , inspect kısmında getirdiğimiz veriler içerisinde bayrağın nerede olduğuna bakarız. Bayrak data içerisindeki sys içerisindeki country bölümündedir. Bundan dolayı bayrağı elde etmek için ve eğer console yazdıracaksak, data.sys.country diye bayrağa ulaşırız. Fakat buradan çektiğimiz veri Büyük harfle yazılmış örneğin Türkiye için TR seklinde, ingiltere için EN seklinde, ama biz dinamik bayrağı dinamik hale getirmek için kullanacağımız url'de ülke kısmını küçük harle belirtiriz. Flagpedia sitesinden kullanacağımız bayrağın urlsini ve nasıl kullanacağını çektik, şu şekilde; "https://flagcdn.com/16x12/tr.png" bir kullanımı var ve dikkat ederseniz ülke bölümü küçük harfle ondan dolayı data.sys.country ile çektiğimiz veriyi, toLowerCase kullanarak, yani data.sys.country.toLowerCase() yaparak istediğimiz hale getiririz.

// * Yukardaki isteği attığımızda Failed to load resource: the server responded with a status of 401 (Unauthorized) hatası alırız, bu hata bize yetkisizsiniz hatası verir, bunun nedeni api istediği attığımızda eklediğimiz url'ye appid={API key} değerini yani izni de eklememiz gerekir. Open weather sitesinde sağ üst köşede bize özel bölümün alt seçeneklerinde bize ait api key numarası var onu kullanmalıyız. Bahsettiğimiz key numarasını alır ve api.js de apiKey isimli değişkene atayıp anu da fetch yaptığımız yapının arkasına &appid olarak ekleyerek kullanırız. Şu şekilde :    const response = fetch(`${baseUrl}?q= ${city}&appid=${apiKey}`) Eğer fonksiyonu çağırırken getWeather(); içerisine city bölümüne şehir yazmazsak yani getWeather("malatya"); gibisinden , ?q city bölümünden undefined hatası alırız. Bu sefer de pending hatası alırız. Bu hata async yapmadığımızdan olur. api.js'de gidip fonksiyonu asenkron yaparız.


elements.form.addEventListener("submit",async (e)=>{

    // * Form elemanını izlemek istiyoruz. Uijs de htmlden çekeceğimiz elemanları bir elements objesi içerisine aktardık, burada da uı.js'de export edilen o elemanı çektik, main.js'in en üstünde elemanın doğru bir şekilde gelip gelmediğine baktık, elements'in içerisindeki form elemanını addEventListener ile gönderilmesini izlemek istiyoruz, takip etmek için submit'i kullanmamız gerekiyor, submitin yanındaki fonksiyona event parametresi atadık, ve aşağıdaki gibi console'la çıktı aldık, çok kısa süre console'daki "Form Gönderildi" yazdı ve kayboldu, bunun nedeni form elemanının default olarak sayfayı yenilemesidir. Bunun önüne geçmek için e.preventDefault()'u kullandık çünkü e.preventDefault() sayfanın yenilenmesini engeller ve biz Form Gönderildi mesajını console da rahatlıkla görebiliriz.


    // * Sayfa yenilenmesini engelle

    e.preventDefault();

    //* console.log("Form Gönderildi!");

    // * Form'u takip etmemizin nedeni gönderilen elemana ulaşmak istememiz. Malatya yazıldıysa ona.console'a sadece "e" parametresini yazarsak console da submitEvent başlığı altında bir çıktı görürüz. Biz oradaki target'a, target bu arada bir dizi ve biz onun sıfırıncı elemanına erişmeliyiz, sıfırıncı eleman inputtur. Target'ın sıfırıncı elemanının değerine erişmemiz için de sonuna .value eklemeliyiz. Bu şekilde Erzincan yazdıysak inputa ve arattıysak console da Erzincan'ı Malatya yazdıysak Malatya'yı görürüz.

    // * console.log(e.target[0].value);

    // * Form içerisindeki inputun değerine eriş

    const query = e.target[0].value.trim();

    // * Yukarıda kullanılan .trim() metodu başındaki ve sonundaki boşlukları kaldırır. Misal biz inputa bir değer girerken boşluk bırakarak girdik, trim bu boşluğu kaldırıp verinin boşluk olmadan konumlanmasını sağlar.


    //* Eğer input boş ise fonksiyonu durdur

    if(!query){

        alert("Şehir isminin girilmesi zorunludur. Lütfen şehir adı giriniz.");

        return;
    }

    

    // * Biz yukarıda inputa girilen şehre ulaştık ve onu query adlı değişkene atadık. Şimdi aşağıda bu şehir verisiyle Api'dan o şehre ait olan verileri çekip bir değişkene atayacağız. getWeather() fonksiyonunun içerisine query değikenini yani şehri yazdık, onu da yani ondan apidan gelen veriyi de const weatherData değişkenine atadık. fakat bu işlem bir süre alacağından yani api'dan veri bir süre sonra geleceğinden beklememiz lazım yukarıya gidip fonksiyonumuzu asenkron yaptıktan sonra getWeather(query) nin önüne await atayıp bekle dedik.

    // * Loader'ı render et

    showLoader();


    try {

        // * Api'dan hava durumu verilerini al

        const weatherData= await getWeather(query);

        // * Api'dan bayrak verilerini al

        const flagUrl = getFlagUrl(weatherData.sys.country.toLowerCase());

        // * Hava durumu verilerini ve bayrak verilerini render et

        displayWeather(weatherData,flagUrl);

        // * Error'ı gizle

        hideError();
        
    } catch (error) {

        // * Eğer hata varsa error fonksiyonunu çalıştır

        showError();
        
    }finally{

         // * Loader'ı gizle

             hideLoader();

        
    }

    


    

   

   

   


}

);


// * Data-list için option'lar oluşturacak fonksiyon

const createOption =(cities)=>{


// * Dışarıdan verilen şehir dizisini dön ve her bir dizi elemanı için bir option oluştur.

// * Bir dizi dönüp yeni bir dizi oluşturmak istiyorsak map(), bir dizi dönüp bu dizinin her bir elemanı için yeni bir eleman oluşturmak istiyorsak forEach() kullanırız. Bundan dolayı burada forEach kullanmak zorundayız. constants.js 'de oluşturduğumuz dizinin her bir elemanı olan şehirleri dönüp her bir şehir için yeni bir dizi değil, bir option elemanı oluşturmak istiyoruz.

cities.forEach((city)=>{

    // * Her eleman için bir option oluştur

    const option = document.createElement("option");


    // * Option'ların value'sını şehir adı olarak ayarla

    // * Oluşturulan option elemanının value değeri diye bir değeri var, ve bu boş dönüyor, yukarıda şehirleri için bir option dönerken ilgili option'ların value değerini de aşağıda atayıp sonra console yaptık.Yani Ağrı için oluşturulan option kartı döngüsünü tamamlamadan value değerine de Ağrı'yı atayarak console'a yazıdrdık.

    option.value=city;


    // * Oluşturulan option'ları html kısmındaki data-list elemanının içerisine aktar.

    // * Bu oluşturduğumuz option elemanını html içerisindeki bir elemana atamamız için, appendChild() metodunu kullandık aşağıdaki gibi. Elements içerisindeki citiesDataList'e appendChild metodu ile option'u atadık. Js'deki bir eleman html'deki bir yapıya appendChild, append, ve innerHtml gibi metodlarla atanır.

    elements.citiesDataList.appendChild(option);


   



});

};







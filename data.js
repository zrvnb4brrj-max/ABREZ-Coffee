// عدّل هنا: بيانات المقهى والمنيو. الأسعار بالريال وهي تجريبية.
const CONFIG = {
  whatsapp: "",            // مثال: 9665XXXXXXXX
  email: "",
  instagram: "",           // اسم الحساب فقط
  mapQuery: "ABREZ cafe أبريز",  // أو الإحداثيات "24.7,46.6"
  address: ["", ""]        // [عربي, English]
};
const CATS = { hot:["ساخنة","Hot"], cold:["باردة","Cold"], filter:["مقطرة","Filter"] };
// [category, image, [الاسم,name], [الوصف,description], price]
const MENU = [
 ["hot","espresso",["إسبريسو","Espresso"],["جرعة مركزة بقوام مخملي","A dense, velvety shot"],12],
 ["hot","flat-white",["فلات وايت","Flat White"],["إسبريسو مزدوج وحليب ناعم","Double shot, silky milk"],19],
 ["hot","spanish",["سبانش لاتيه","Spanish Latte"],["حليب مكثف وإسبريسو","Espresso with condensed milk"],22],
 ["cold","cold-brew",["كولد برو","Cold Brew"],["منقوع على البارد ١٨ ساعة","Steeped cold for 18 hours"],21],
 ["cold","iced-latte",["آيس لاتيه","Iced Latte"],["منعش ومتوازن","Crisp and balanced"],20],
 ["filter","v60",["في 60","V60"],["محصول اليوم بنكهات صافية","Today’s origin, clean cup"],24],
 ["filter","chemex",["كيمكس","Chemex"],["لشخصين","Serves two"],34]
];
const SWEETS = [
 ["","san-sebastian",["سان سبستيان","San Sebastian"],["تشيز كيك محروق بقلب كريمي","Burnt cheesecake, creamy centre"],29],
 ["","date-cake",["كيكة التمر","Date Cake"],["مع صوص التوفي الدافئ","With warm toffee sauce"],26],
 ["","croissant",["كرواسون بالفستق","Pistachio Croissant"],["يُخبز كل صباح","Baked every morning"],23]
];
const GALLERY = ["1","2","3","4","5","6"]; // assets/gallery/1.jpg ...

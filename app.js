
(function () {
  "use strict";
  const BOUNDS = [-2700100.0, -2503692.28515625, 2750100.0, 3345692.28515625];
  const HMIN = -100.0, HMAX = 5000.0;
  const IMG_W = 2048, IMG_H = 2198;
  const STATIONS = [{"name":"Belgrano II Antartic Base","country":"Argentina","type":"Station","season":"Year-Round","status":"Open","year":1979,"elev":188.8,"elev_src":"dem","map_elev":256.5,"lat":-77.87389,"lon":-34.62778,"x":-751371.9,"y":1088046.6,"color":"#d08a45","color_hi":"#ecb072","country_cn":"阿根廷","type_cn":"科考站","season_cn":"常年站","status_cn":"运行中","name_cn":"","label":false},{"name":"Brown Antartic Base","country":"Argentina","type":"Station","season":"Seasonal","status":"Temporarily Closed","year":1951,"elev":69.8,"elev_src":"dem","map_elev":22.0,"lat":-64.89537,"lon":-62.87045,"x":-2465602.8,"y":1263317.6,"color":"#d08a45","color_hi":"#ecb072","country_cn":"阿根廷","type_cn":"科考站","season_cn":"夏季站","status_cn":"临时关闭","name_cn":"","label":false},{"name":"Cámara Antartic Base","country":"Argentina","type":"Station","season":"Seasonal","status":"Open","year":1953,"elev":20.0,"elev_src":"dem","map_elev":22.0,"lat":-62.59386,"lon":-59.91934,"x":-2624998.1,"y":1520474.4,"color":"#d08a45","color_hi":"#ecb072","country_cn":"阿根廷","type_cn":"科考站","season_cn":"夏季站","status_cn":"运行中","name_cn":"","label":false},{"name":"Carlini Antartic Base","country":"Argentina","type":"Station","season":"Year-Round","status":"Open","year":1953,"elev":50.7,"elev_src":"dem","map_elev":10.0,"lat":-62.2379,"lon":-58.66684,"x":-2626084.1,"y":1598766.5,"color":"#d08a45","color_hi":"#ecb072","country_cn":"阿根廷","type_cn":"科考站","season_cn":"常年站","status_cn":"运行中","name_cn":"","label":false},{"name":"Decepcion Antartic Base","country":"Argentina","type":"Station","season":"Seasonal","status":"Open","year":1948,"elev":59.0,"elev_src":"dem","map_elev":7.0,"lat":-62.97676,"lon":-60.7007,"x":-2607163.9,"y":1463030.6,"color":"#d08a45","color_hi":"#ecb072","country_cn":"阿根廷","type_cn":"科考站","season_cn":"夏季站","status_cn":"运行中","name_cn":"","label":false},{"name":"Esperanza Antartic Base","country":"Argentina","type":"Station","season":"Year-Round","status":"Open","year":1952,"elev":83.7,"elev_src":"dem","map_elev":25.0,"lat":-63.39696,"lon":-56.99805,"x":-2466861.9,"y":1602117.9,"color":"#d08a45","color_hi":"#ecb072","country_cn":"阿根廷","type_cn":"科考站","season_cn":"常年站","status_cn":"运行中","name_cn":"埃斯佩兰萨站","label":false},{"name":"Marambio Antartic Base","country":"Argentina","type":"Station","season":"Year-Round","status":"Open","year":1969,"elev":59.9,"elev_src":"dem","map_elev":209.5,"lat":-64.24177,"lon":-56.62322,"x":-2375693.0,"y":1565099.6,"color":"#d08a45","color_hi":"#ecb072","country_cn":"阿根廷","type_cn":"科考站","season_cn":"常年站","status_cn":"运行中","name_cn":"马兰比奥站","label":false},{"name":"Matienzo Antartic Base","country":"Argentina","type":"Station","season":"Seasonal","status":"Open","year":1961,"elev":17.0,"elev_src":"dem","map_elev":32.0,"lat":-64.97586,"lon":-60.07095,"x":-2393018.9,"y":1377662.0,"color":"#d08a45","color_hi":"#ecb072","country_cn":"阿根廷","type_cn":"科考站","season_cn":"夏季站","status_cn":"运行中","name_cn":"","label":false},{"name":"Melchior Antartic Base","country":"Argentina","type":"Station","season":"Seasonal","status":"Temporarily Closed","year":1947,"elev":20.6,"elev_src":"dem","map_elev":4.0,"lat":-64.3257,"lon":-62.97633,"x":-2525759.4,"y":1288253.4,"color":"#d08a45","color_hi":"#ecb072","country_cn":"阿根廷","type_cn":"科考站","season_cn":"夏季站","status_cn":"临时关闭","name_cn":"","label":false},{"name":"Orcadas Antartic Base","country":"Argentina","type":"Station","season":"Year-Round","status":"Open","year":1904,"elev":51.4,"elev_src":"dem","map_elev":8.0,"lat":-60.73759,"lon":-44.73739,"x":-2285851.9,"y":2306902.8,"color":"#d08a45","color_hi":"#ecb072","country_cn":"阿根廷","type_cn":"科考站","season_cn":"常年站","status_cn":"运行中","name_cn":"","label":false},{"name":"Petrel Antartic Base","country":"Argentina","type":"Station","season":"Year-Round","status":"Open","year":1952,"elev":38.4,"elev_src":"dem","map_elev":18.0,"lat":-63.4783,"lon":-56.23099,"x":-2437452.2,"y":1629823.3,"color":"#d08a45","color_hi":"#ecb072","country_cn":"阿根廷","type_cn":"科考站","season_cn":"常年站","status_cn":"运行中","name_cn":"","label":false},{"name":"Primavera Antartic Base","country":"Argentina","type":"Station","season":"Seasonal","status":"Open","year":1977,"elev":43.7,"elev_src":"dem","map_elev":50.0,"lat":-64.15585,"lon":-60.95426,"x":-2495675.6,"y":1385981.5,"color":"#d08a45","color_hi":"#ecb072","country_cn":"阿根廷","type_cn":"科考站","season_cn":"夏季站","status_cn":"运行中","name_cn":"","label":false},{"name":"San Martin Antartic Base","country":"Argentina","type":"Station","season":"Year-Round","status":"Open","year":1951,"elev":12.3,"elev_src":"dem","map_elev":5.0,"lat":-68.1303,"lon":-67.10293,"x":-2214860.2,"y":935460.0,"color":"#d08a45","color_hi":"#ecb072","country_cn":"阿根廷","type_cn":"科考站","season_cn":"常年站","status_cn":"运行中","name_cn":"","label":false},{"name":"Casey","country":"Australia","type":"Station","season":"Year-Round","status":"Open","year":1969,"elev":1.8,"elev_src":"dem","map_elev":32.0,"lat":-66.28234,"lon":110.52679,"x":2447034.9,"y":-916213.3,"color":"#5c9bd6","color_hi":"#8fc0ea","country_cn":"澳大利亚","type_cn":"科考站","season_cn":"常年站","status_cn":"运行中","name_cn":"凯西站","label":false},{"name":"Davis","country":"Australia","type":"Station","season":"Year-Round","status":"Open","year":1957,"elev":21.8,"elev_src":"dem","map_elev":27.0,"lat":-68.57594,"lon":77.96952,"x":2302481.7,"y":490688.1,"color":"#5c9bd6","color_hi":"#8fc0ea","country_cn":"澳大利亚","type_cn":"科考站","season_cn":"常年站","status_cn":"运行中","name_cn":"戴维斯站","label":true},{"name":"Edgeworth David","country":"Australia","type":"Camp","season":"Seasonal","status":"Open","year":null,"elev":2.8,"elev_src":"dem","map_elev":15.0,"lat":-66.24993,"lon":100.60421,"x":2571918.2,"y":-481517.1,"color":"#5c9bd6","color_hi":"#8fc0ea","country_cn":"澳大利亚","type_cn":"营地","season_cn":"夏季站","status_cn":"运行中","name_cn":"","label":false},{"name":"Law","country":"Australia","type":"Refuge","season":"Seasonal","status":"Open","year":null,"elev":58.8,"elev_src":"dem","map_elev":0.0,"lat":-69.3883,"lon":76.3807,"x":2199372.9,"y":532868.7,"color":"#5c9bd6","color_hi":"#8fc0ea","country_cn":"澳大利亚","type_cn":"避难所","season_cn":"夏季站","status_cn":"运行中","name_cn":"","label":false},{"name":"Mawson","country":"Australia","type":"Station","season":"Year-Round","status":"Open","year":1954,"elev":70.2,"elev_src":"dem","map_elev":15.0,"lat":-67.60264,"lon":62.87303,"x":2192728.6,"y":1123378.8,"color":"#5c9bd6","color_hi":"#8fc0ea","country_cn":"澳大利亚","type_cn":"科考站","season_cn":"常年站","status_cn":"运行中","name_cn":"莫森站","label":true},{"name":"Wilkins Aerodrome","country":"Australia","type":"Airfield Camp","season":"Seasonal","status":"Open","year":2003,"elev":688.2,"elev_src":"dem","map_elev":734.7,"lat":-66.68742,"lon":111.48715,"x":2388677.0,"y":-940306.1,"color":"#5c9bd6","color_hi":"#8fc0ea","country_cn":"澳大利亚","type_cn":"机场营地","season_cn":"夏季站","status_cn":"运行中","name_cn":"","label":false},{"name":"Princess Elisabeth Antarctica","country":"Belgium","type":"Station","season":"Seasonal","status":"Open","year":2008,"elev":1356.8,"elev_src":"dem","map_elev":1382.0,"lat":-71.94986,"lon":23.34689,"x":783447.2,"y":1815053.7,"color":"#4fa896","color_hi":"#7ccdb9","country_cn":"比利时","type_cn":"科考站","season_cn":"夏季站","status_cn":"运行中","name_cn":"伊丽莎白公主站","label":false},{"name":"Goeldi","country":"Brazil","type":"Refuge","season":"Seasonal","status":"Open","year":1988,"elev":172.9,"elev_src":"dem","map_elev":0.0,"lat":-61.13333,"lon":-55.35,"x":-2633952.0,"y":1820436.3,"color":"#d08a45","color_hi":"#ecb072","country_cn":"巴西","type_cn":"避难所","season_cn":"夏季站","status_cn":"运行中","name_cn":"","label":false},{"name":"Comandante Ferraz","country":"Brazil","type":"Station","season":"Year-Round","status":"Open","year":1984,"elev":25.2,"elev_src":"dem","map_elev":3.0,"lat":-62.08547,"lon":-58.39872,"x":-2633512.4,"y":1620228.6,"color":"#d08a45","color_hi":"#ecb072","country_cn":"巴西","type_cn":"科考站","season_cn":"常年站","status_cn":"运行中","name_cn":"","label":false},{"name":"Criosfera 1","country":"Brazil","type":"Laboratory","season":"Seasonal","status":"Open","year":2012,"elev":1240.0,"elev_src":"dem","map_elev":1200.0,"lat":-84,"lon":-79.5,"x":-641561.0,"y":118906.3,"color":"#d08a45","color_hi":"#ecb072","country_cn":"巴西","type_cn":"实验室","season_cn":"夏季站","status_cn":"运行中","name_cn":"","label":false},{"name":"Criosfera 2","country":"Brazil","type":"Laboratory","season":"Seasonal","status":"Open","year":null,"elev":3960.0,"elev_src":"dem","map_elev":0.0,"lat":-79.69667,"lon":78.67667,"x":1100539.4,"y":220375.6,"color":"#d08a45","color_hi":"#ecb072","country_cn":"巴西","type_cn":"实验室","season_cn":"夏季站","status_cn":"运行中","name_cn":"","label":false},{"name":"Cruls","country":"Brazil","type":"Refuge","season":"Seasonal","status":"Open","year":null,"elev":87.1,"elev_src":"dem","map_elev":0.0,"lat":-62.25,"lon":-58.98,"x":-2633590.3,"y":1583672.2,"color":"#d08a45","color_hi":"#ecb072","country_cn":"巴西","type_cn":"避难所","season_cn":"夏季站","status_cn":"运行中","name_cn":"","label":false},{"name":"St. Kliment Ohridski","country":"Bulgaria","type":"Station","season":"Seasonal","status":"Open","year":1988,"elev":82.6,"elev_src":"dem","map_elev":15.0,"lat":-62.64072,"lon":-60.36523,"x":-2632072.8,"y":1497338.7,"color":"#8d84cf","color_hi":"#b4abea","country_cn":"保加利亚","type_cn":"科考站","season_cn":"夏季站","status_cn":"运行中","name_cn":"","label":false},{"name":"Arturo Prat Antarctic Naval Base","country":"Chile","type":"Station","season":"Year-Round","status":"Open","year":1947,"elev":38.9,"elev_src":"dem","map_elev":3.0,"lat":-62.47872,"lon":-59.6636,"x":-2629602.4,"y":1538857.2,"color":"#d08a45","color_hi":"#ecb072","country_cn":"智利","type_cn":"科考站","season_cn":"常年站","status_cn":"运行中","name_cn":"","label":false},{"name":"Bahía Fildes Maritime Station","country":"Chile","type":"Station","season":"Year-Round","status":"Open","year":null,"elev":39.3,"elev_src":"dem","map_elev":0.0,"lat":-62.20152,"lon":-58.96115,"x":-2637847.4,"y":1587414.0,"color":"#d08a45","color_hi":"#ecb072","country_cn":"智利","type_cn":"科考站","season_cn":"常年站","status_cn":"运行中","name_cn":"","label":false},{"name":"Carvajal","country":"Chile","type":"Station","season":"Seasonal","status":"Temporarily Closed","year":1985,"elev":92.0,"elev_src":"comnap","map_elev":92.0,"lat":-67.76132,"lon":-68.91482,"x":-2282101.0,"y":879911.6,"color":"#d08a45","color_hi":"#ecb072","country_cn":"智利","type_cn":"科考站","season_cn":"夏季站","status_cn":"临时关闭","name_cn":"","label":false},{"name":"Dr. Guillermo Mann","country":"Chile","type":"Refuge","season":"Seasonal","status":"Open","year":1991,"elev":20.7,"elev_src":"dem","map_elev":15.0,"lat":-62.47015,"lon":-60.77118,"x":-2659715.7,"y":1488221.2,"color":"#d08a45","color_hi":"#ecb072","country_cn":"智利","type_cn":"避难所","season_cn":"夏季站","status_cn":"运行中","name_cn":"","label":false},{"name":"Estacion Polar Cientifica Conjunta Glaciar Union","country":"Chile","type":"Camp","season":"Seasonal","status":"Open","year":null,"elev":694.1,"elev_src":"dem","map_elev":680.0,"lat":-79.76667,"lon":-82.91667,"x":-1106214.6,"y":137459.5,"color":"#d08a45","color_hi":"#ecb072","country_cn":"智利","type_cn":"营地","season_cn":"夏季站","status_cn":"运行中","name_cn":"","label":false},{"name":"Gabriel Gonzalez Videla","country":"Chile","type":"Station","season":"Seasonal","status":"Open","year":1951,"elev":55.1,"elev_src":"dem","map_elev":6.0,"lat":-64.82386,"lon":-62.8575,"x":-2472561.4,"y":1267588.8,"color":"#d08a45","color_hi":"#ecb072","country_cn":"智利","type_cn":"科考站","season_cn":"夏季站","status_cn":"运行中","name_cn":"","label":false},{"name":"Lieutenant Rodolfo Marsh Martin Aerodrome","country":"Chile","type":"Airfield Camp","season":"Year-Round","status":"Open","year":1980,"elev":45.3,"elev_src":"dem","map_elev":46.0,"lat":-62.19379,"lon":-58.9806,"x":-2639148.2,"y":1586976.4,"color":"#d08a45","color_hi":"#ecb072","country_cn":"智利","type_cn":"机场营地","season_cn":"常年站","status_cn":"运行中","name_cn":"","label":false},{"name":"O'Higgins Base","country":"Chile","type":"Station","season":"Year-Round","status":"Open","year":1948,"elev":62.8,"elev_src":"dem","map_elev":12.0,"lat":-63.32095,"lon":-57.89978,"x":-2499142.4,"y":1567722.4,"color":"#d08a45","color_hi":"#ecb072","country_cn":"智利","type_cn":"科考站","season_cn":"常年站","status_cn":"运行中","name_cn":"","label":false},{"name":"President Eduardo Frei Antarctic Base","country":"Chile","type":"Station","season":"Year-Round","status":"Open","year":1969,"elev":41.0,"elev_src":"dem","map_elev":48.0,"lat":-62.20023,"lon":-58.96263,"x":-2638015.5,"y":1587422.5,"color":"#d08a45","color_hi":"#ecb072","country_cn":"智利","type_cn":"科考站","season_cn":"常年站","status_cn":"运行中","name_cn":"","label":false},{"name":"Professor Julio Escudero","country":"Chile","type":"Station","season":"Seasonal","status":"Open","year":1995,"elev":41.4,"elev_src":"dem","map_elev":10.0,"lat":-62.20137,"lon":-58.96268,"x":-2637904.4,"y":1587352.6,"color":"#d08a45","color_hi":"#ecb072","country_cn":"智利","type_cn":"科考站","season_cn":"夏季站","status_cn":"运行中","name_cn":"","label":false},{"name":"Rada Covadonga","country":"Chile","type":"Station","season":"Seasonal","status":"Open","year":null,"elev":65.8,"elev_src":"dem","map_elev":0.0,"lat":-63.32066,"lon":-57.89822,"x":-2499128.3,"y":1567808.2,"color":"#d08a45","color_hi":"#ecb072","country_cn":"智利","type_cn":"科考站","season_cn":"夏季站","status_cn":"运行中","name_cn":"","label":false},{"name":"Ripamonti","country":"Chile","type":"Refuge","season":"Seasonal","status":"Open","year":null,"elev":20.0,"elev_src":"dem","map_elev":50.0,"lat":-62.21015,"lon":-58.93474,"x":-2636265.1,"y":1588117.4,"color":"#d08a45","color_hi":"#ecb072","country_cn":"智利","type_cn":"避难所","season_cn":"夏季站","status_cn":"运行中","name_cn":"","label":false},{"name":"Risopatron","country":"Chile","type":"Station","season":"Seasonal","status":"Open","year":1949,"elev":20.0,"elev_src":"dem","map_elev":15.0,"lat":-62.37853,"lon":-59.70072,"x":-2640541.0,"y":1542962.8,"color":"#d08a45","color_hi":"#ecb072","country_cn":"智利","type_cn":"科考站","season_cn":"夏季站","status_cn":"运行中","name_cn":"","label":false},{"name":"Yelcho","country":"Chile","type":"Station","season":"Seasonal","status":"Open","year":1962,"elev":12.1,"elev_src":"dem","map_elev":10.0,"lat":-64.87586,"lon":-63.58381,"x":-2483129.3,"y":1233511.0,"color":"#d08a45","color_hi":"#ecb072","country_cn":"智利","type_cn":"科考站","season_cn":"夏季站","status_cn":"运行中","name_cn":"","label":false},{"name":"Great Wall","country":"China","type":"Station","season":"Year-Round","status":"Open","year":1985,"elev":42.8,"elev_src":"dem","map_elev":10.0,"lat":-62.21752,"lon":-58.96199,"x":-2636293.9,"y":1586426.3,"color":"#e04a3d","color_hi":"#ff7a6a","country_cn":"中国","type_cn":"科考站","season_cn":"常年站","status_cn":"运行中","name_cn":"长城站","label":true},{"name":"Kunlun","country":"China","type":"Station","season":"Seasonal","status":"Open","year":2009,"elev":4080.0,"elev_src":"dem","map_elev":4087.0,"lat":-80.41719,"lon":77.116,"x":1017259.1,"y":232684.5,"color":"#e04a3d","color_hi":"#ff7a6a","country_cn":"中国","type_cn":"科考站","season_cn":"夏季站","status_cn":"运行中","name_cn":"昆仑站","label":true},{"name":"QinLing","country":"China","type":"Station","season":"Year-Round","status":"Open","year":2024,"elev":0.0,"elev_src":"coast","map_elev":0.0,"lat":-74.93407,"lon":163.71301,"x":461637.4,"y":-1580008.0,"color":"#e04a3d","color_hi":"#ff7a6a","country_cn":"中国","type_cn":"科考站","season_cn":"常年站","status_cn":"运行中","name_cn":"秦岭站","label":true},{"name":"Taishan","country":"China","type":"Camp","season":"Seasonal","status":"Open","year":2014,"elev":2624.5,"elev_src":"dem","map_elev":2621.0,"lat":-73.85,"lon":76.96667,"x":1720485.0,"y":398259.7,"color":"#e04a3d","color_hi":"#ff7a6a","country_cn":"中国","type_cn":"营地","season_cn":"夏季站","status_cn":"运行中","name_cn":"泰山站","label":true},{"name":"Zhongshan","country":"China","type":"Station","season":"Year-Round","status":"Open","year":1989,"elev":20.2,"elev_src":"dem","map_elev":11.0,"lat":-69.37321,"lon":76.37187,"x":2200934.8,"y":533606.1,"color":"#e04a3d","color_hi":"#ff7a6a","country_cn":"中国","type_cn":"科考站","season_cn":"常年站","status_cn":"运行中","name_cn":"中山站","label":true},{"name":"Zhongshan Skiway","country":"China","type":"Airfield Camp","season":"Seasonal","status":"Open","year":2022,"elev":773.5,"elev_src":"dem","map_elev":760.0,"lat":-69.62361,"lon":76.49222,"x":2174765.3,"y":522427.2,"color":"#e04a3d","color_hi":"#ff7a6a","country_cn":"中国","type_cn":"机场营地","season_cn":"夏季站","status_cn":"运行中","name_cn":"中山站","label":true},{"name":"Johann Gregor Mendel Czech Antarctic Station","country":"Czech Republic","type":"Station","season":"Seasonal","status":"Open","year":2006,"elev":83.2,"elev_src":"dem","map_elev":10.0,"lat":-63.80062,"lon":-57.88259,"x":-2452189.3,"y":1539293.9,"color":"#8d84cf","color_hi":"#b4abea","country_cn":"捷克","type_cn":"科考站","season_cn":"夏季站","status_cn":"运行中","name_cn":"门德尔站","label":false},{"name":"Pedro Vicente Maldonado","country":"Ecuador","type":"Station","season":"Seasonal","status":"Open","year":1990,"elev":38.8,"elev_src":"dem","map_elev":10.0,"lat":-62.44933,"lon":-59.74097,"x":-2634595.0,"y":1537007.0,"color":"#d08a45","color_hi":"#ecb072","country_cn":"厄瓜多尔","type_cn":"科考站","season_cn":"夏季站","status_cn":"运行中","name_cn":"","label":false},{"name":"Republica del Ecuador","country":"Ecuador","type":"Refuge","season":"Seasonal","status":"Open","year":1990,"elev":23.7,"elev_src":"dem","map_elev":10.0,"lat":-62.12099,"lon":-58.39516,"x":-2629930.1,"y":1618250.0,"color":"#d08a45","color_hi":"#ecb072","country_cn":"厄瓜多尔","type_cn":"避难所","season_cn":"夏季站","status_cn":"运行中","name_cn":"","label":false},{"name":"Aboa","country":"Finland","type":"Station","season":"Seasonal","status":"Temporarily Closed","year":1988,"elev":300.4,"elev_src":"dem","map_elev":400.0,"lat":-73.04228,"lon":-13.40736,"x":-430245.2,"y":1804952.3,"color":"#4fa896","color_hi":"#7ccdb9","country_cn":"芬兰","type_cn":"科考站","season_cn":"夏季站","status_cn":"临时关闭","name_cn":"","label":false},{"name":"D85 Skiway camp","country":"France","type":"Airfield Camp","season":"Seasonal","status":"Open","year":null,"elev":2603.6,"elev_src":"dem","map_elev":2850.0,"lat":-70.425,"lon":134.14583,"x":1540598.3,"y":-1495335.2,"color":"#4fa896","color_hi":"#7ccdb9","country_cn":"法国","type_cn":"机场营地","season_cn":"夏季站","status_cn":"运行中","name_cn":"","label":false},{"name":"Dumont d'Urville","country":"France","type":"Station","season":"Year-Round","status":"Open","year":1956,"elev":42.0,"elev_src":"comnap","map_elev":42.0,"lat":-66.66283,"lon":140.00133,"x":1651835.3,"y":-1968673.6,"color":"#4fa896","color_hi":"#7ccdb9","country_cn":"法国","type_cn":"科考站","season_cn":"常年站","status_cn":"运行中","name_cn":"迪蒙迪维尔站","label":false},{"name":"Robert Guillard","country":"France","type":"Station","season":"Seasonal","status":"Open","year":1994,"elev":40.7,"elev_src":"dem","map_elev":10.0,"lat":-66.68761,"lon":139.90717,"x":1653263.9,"y":-1963812.7,"color":"#4fa896","color_hi":"#7ccdb9","country_cn":"法国","type_cn":"科考站","season_cn":"夏季站","status_cn":"运行中","name_cn":"","label":false},{"name":"German Antarctic Receiving Station (GARS)","country":"Germany","type":"Station","season":"Year-Round","status":"Open","year":1991,"elev":60.4,"elev_src":"dem","map_elev":17.0,"lat":-63.32109,"lon":-57.90094,"x":-2499160.5,"y":1567663.3,"color":"#4fa896","color_hi":"#7ccdb9","country_cn":"德国","type_cn":"科考站","season_cn":"常年站","status_cn":"运行中","name_cn":"","label":false},{"name":"Gondwana","country":"Germany","type":"Station","season":"Seasonal","status":"Open","year":1983,"elev":20.0,"elev_src":"comnap","map_elev":20.0,"lat":-74.6355,"lon":164.22122,"x":456577.2,"y":-1615793.1,"color":"#4fa896","color_hi":"#7ccdb9","country_cn":"德国","type_cn":"科考站","season_cn":"夏季站","status_cn":"运行中","name_cn":"","label":false},{"name":"Kohnen","country":"Germany","type":"Station","season":"Seasonal","status":"Open","year":2000,"elev":2880.0,"elev_src":"dem","map_elev":2892.0,"lat":-75.00191,"lon":0.06634,"x":1897.1,"y":1638571.3,"color":"#4fa896","color_hi":"#7ccdb9","country_cn":"德国","type_cn":"科考站","season_cn":"夏季站","status_cn":"运行中","name_cn":"","label":false},{"name":"Neumayer III","country":"Germany","type":"Station","season":"Year-Round","status":"Open","year":2009,"elev":40.0,"elev_src":"dem","map_elev":42.0,"lat":-70.66052,"lon":-8.28415,"x":-305549.3,"y":2098528.4,"color":"#4fa896","color_hi":"#7ccdb9","country_cn":"德国","type_cn":"科考站","season_cn":"常年站","status_cn":"运行中","name_cn":"诺伊迈尔站","label":true},{"name":"Bharati","country":"India","type":"Station","season":"Year-Round","status":"Open","year":2012,"elev":37.6,"elev_src":"dem","map_elev":35.0,"lat":-69.4068,"lon":76.19525,"x":2195622.3,"y":539489.6,"color":"#4fa896","color_hi":"#7ccdb9","country_cn":"印度","type_cn":"科考站","season_cn":"常年站","status_cn":"运行中","name_cn":"","label":false},{"name":"Maitri","country":"India","type":"Station","season":"Year-Round","status":"Open","year":1989,"elev":181.5,"elev_src":"dem","map_elev":117.0,"lat":-70.76683,"lon":11.73078,"x":428744.0,"y":2064739.4,"color":"#4fa896","color_hi":"#7ccdb9","country_cn":"印度","type_cn":"科考站","season_cn":"常年站","status_cn":"运行中","name_cn":"","label":false},{"name":"Browning Pass","country":"Italy","type":"Airfield Camp","season":"Seasonal","status":"Open","year":1997,"elev":29.1,"elev_src":"dem","map_elev":63.0,"lat":-74.62291,"lon":163.91517,"x":465587.2,"y":-1614669.2,"color":"#4fa896","color_hi":"#7ccdb9","country_cn":"意大利","type_cn":"机场营地","season_cn":"夏季站","status_cn":"运行中","name_cn":"","label":false},{"name":"Concordia","country":"Italy","type":"Station","season":"Year-Round","status":"Open","year":1997,"elev":3220.0,"elev_src":"dem","map_elev":3233.0,"lat":-75.09998,"lon":123.33261,"x":1359969.3,"y":-894441.1,"color":"#4fa896","color_hi":"#7ccdb9","country_cn":"意大利","type_cn":"科考站","season_cn":"常年站","status_cn":"运行中","name_cn":"康宏站","label":true},{"name":"Enigma Lake","country":"Italy","type":"Airfield Camp","season":"Seasonal","status":"Open","year":2005,"elev":157.9,"elev_src":"dem","map_elev":250.0,"lat":-74.71916,"lon":164.02771,"x":459486.8,"y":-1605350.8,"color":"#4fa896","color_hi":"#7ccdb9","country_cn":"意大利","type_cn":"机场营地","season_cn":"夏季站","status_cn":"运行中","name_cn":"","label":false},{"name":"Mario Zucchelli","country":"Italy","type":"Station","season":"Seasonal","status":"Open","year":1986,"elev":15.0,"elev_src":"comnap","map_elev":15.0,"lat":-74.69481,"lon":164.11327,"x":457826.1,"y":-1608624.6,"color":"#4fa896","color_hi":"#7ccdb9","country_cn":"意大利","type_cn":"科考站","season_cn":"夏季站","status_cn":"运行中","name_cn":"","label":false},{"name":"Mid Point","country":"Italy","type":"Airfield Camp","season":"Seasonal","status":"Open","year":1988,"elev":2440.2,"elev_src":"dem","map_elev":2520.0,"lat":-75.5417,"lon":145.8204,"x":887054.4,"y":-1306261.1,"color":"#4fa896","color_hi":"#7ccdb9","country_cn":"意大利","type_cn":"机场营地","season_cn":"夏季站","status_cn":"运行中","name_cn":"","label":false},{"name":"Talos Dome","country":"Italy","type":"Camp","season":"Seasonal","status":"Open","year":null,"elev":2300.0,"elev_src":"dem","map_elev":0.0,"lat":-72.83021,"lon":159.20043,"x":667254.8,"y":-1756600.4,"color":"#4fa896","color_hi":"#7ccdb9","country_cn":"意大利","type_cn":"营地","season_cn":"夏季站","status_cn":"运行中","name_cn":"","label":false},{"name":"Asuka","country":"Japan","type":"Station","season":"Seasonal","status":"Temporarily Closed","year":1985,"elev":968.2,"elev_src":"dem","map_elev":980.3,"lat":-71.52627,"lon":24.11252,"x":826899.0,"y":1847473.0,"color":"#4fa896","color_hi":"#7ccdb9","country_cn":"日本","type_cn":"科考站","season_cn":"夏季站","status_cn":"临时关闭","name_cn":"","label":false},{"name":"Dome Fuji","country":"Japan","type":"Station","season":"Seasonal","status":"Temporarily Closed","year":1995,"elev":3794.6,"elev_src":"dem","map_elev":3810.0,"lat":-77.31708,"lon":39.69877,"x":883685.5,"y":1064450.9,"color":"#4fa896","color_hi":"#7ccdb9","country_cn":"日本","type_cn":"科考站","season_cn":"夏季站","status_cn":"临时关闭","name_cn":"","label":false},{"name":"Mizuho","country":"Japan","type":"Station","season":"Seasonal","status":"Temporarily Closed","year":1970,"elev":2236.3,"elev_src":"dem","map_elev":2244.4,"lat":-70.69905,"lon":44.27781,"x":1477506.7,"y":1515230.9,"color":"#4fa896","color_hi":"#7ccdb9","country_cn":"日本","type_cn":"科考站","season_cn":"夏季站","status_cn":"临时关闭","name_cn":"","label":false},{"name":"S17 Camp","country":"Japan","type":"Camp","season":"Seasonal","status":"Open","year":null,"elev":610.1,"elev_src":"dem","map_elev":620.0,"lat":-69.02808,"lon":40.09245,"x":1483447.8,"y":1762122.2,"color":"#4fa896","color_hi":"#7ccdb9","country_cn":"日本","type_cn":"营地","season_cn":"夏季站","status_cn":"运行中","name_cn":"","label":false},{"name":"Syowa","country":"Japan","type":"Station","season":"Year-Round","status":"Open","year":1957,"elev":20.0,"elev_src":"dem","map_elev":29.0,"lat":-69.00412,"lon":39.58184,"x":1469398.3,"y":1777344.3,"color":"#4fa896","color_hi":"#7ccdb9","country_cn":"日本","type_cn":"科考站","season_cn":"常年站","status_cn":"运行中","name_cn":"昭和站","label":false},{"name":"Dirck Gerritsz Laboratory","country":"Netherlands","type":"Laboratory","season":"Seasonal","status":"Open","year":2012,"elev":16.0,"elev_src":"comnap","map_elev":16.0,"lat":-67.56864,"lon":-68.12438,"x":-2289900.8,"y":919402.7,"color":"#4fa896","color_hi":"#7ccdb9","country_cn":"荷兰","type_cn":"实验室","season_cn":"夏季站","status_cn":"运行中","name_cn":"","label":false},{"name":"Scott Base","country":"New Zealand","type":"Station","season":"Year-Round","status":"Open","year":1957,"elev":10.0,"elev_src":"comnap","map_elev":10.0,"lat":-77.84944,"lon":166.76728,"x":303292.0,"y":-1289778.5,"color":"#5c9bd6","color_hi":"#8fc0ea","country_cn":"新西兰","type_cn":"科考站","season_cn":"常年站","status_cn":"运行中","name_cn":"斯科特基地","label":true},{"name":"Tor","country":"Norway","type":"Refuge","season":"Seasonal","status":"Open","year":1993,"elev":1683.2,"elev_src":"dem","map_elev":1625.0,"lat":-71.88952,"lon":5.15989,"x":178399.1,"y":1975596.5,"color":"#4fa896","color_hi":"#7ccdb9","country_cn":"挪威","type_cn":"避难所","season_cn":"夏季站","status_cn":"运行中","name_cn":"","label":false},{"name":"Troll Station","country":"Norway","type":"Station","season":"Year-Round","status":"Open","year":1990,"elev":1333.0,"elev_src":"dem","map_elev":1275.0,"lat":-72.01195,"lon":2.53307,"x":87066.6,"y":1968085.4,"color":"#4fa896","color_hi":"#7ccdb9","country_cn":"挪威","type_cn":"科考站","season_cn":"常年站","status_cn":"运行中","name_cn":"特罗尔站","label":false},{"name":"Machu Picchu","country":"Peru","type":"Station","season":"Seasonal","status":"Open","year":1989,"elev":77.5,"elev_src":"dem","map_elev":3.5,"lat":-62.09159,"lon":-58.47056,"x":-2634941.3,"y":1616557.1,"color":"#d08a45","color_hi":"#ecb072","country_cn":"秘鲁","type_cn":"科考站","season_cn":"夏季站","status_cn":"运行中","name_cn":"","label":false},{"name":"Henryk Arctowski","country":"Poland","type":"Station","season":"Year-Round","status":"Open","year":1977,"elev":43.7,"elev_src":"dem","map_elev":2.0,"lat":-62.15977,"lon":-58.47332,"x":-2628330.9,"y":1612327.1,"color":"#8d84cf","color_hi":"#b4abea","country_cn":"波兰","type_cn":"科考站","season_cn":"常年站","status_cn":"运行中","name_cn":"","label":false},{"name":"Mountain Evening","country":"Republic of Belarus","type":"Station","season":"Seasonal","status":"Open","year":2006,"elev":146.5,"elev_src":"dem","map_elev":95.0,"lat":-67.65833,"lon":46.15333,"x":1772315.8,"y":1702363.0,"color":"#8d84cf","color_hi":"#b4abea","country_cn":"白俄罗斯","type_cn":"科考站","season_cn":"夏季站","status_cn":"运行中","name_cn":"","label":false},{"name":"Jang Bogo","country":"Republic of Korea","type":"Station","season":"Year-Round","status":"Open","year":2014,"elev":36.6,"elev_src":"comnap","map_elev":36.6,"lat":-74.62333,"lon":164.2,"x":457541.8,"y":-1616918.3,"color":"#4fa896","color_hi":"#7ccdb9","country_cn":"韩国","type_cn":"科考站","season_cn":"常年站","status_cn":"运行中","name_cn":"张保皋站","label":false},{"name":"King Sejong","country":"Republic of Korea","type":"Station","season":"Year-Round","status":"Open","year":1988,"elev":55.6,"elev_src":"dem","map_elev":10.0,"lat":-62.21667,"lon":-58.78333,"x":-2631418.1,"y":1594689.9,"color":"#4fa896","color_hi":"#7ccdb9","country_cn":"韩国","type_cn":"科考站","season_cn":"常年站","status_cn":"运行中","name_cn":"","label":false},{"name":"Bellingshausen","country":"Russia","type":"Station","season":"Year-Round","status":"Open","year":1968,"elev":37.8,"elev_src":"dem","map_elev":16.0,"lat":-62.19818,"lon":-58.96061,"x":-2638161.5,"y":1587636.9,"color":"#8d84cf","color_hi":"#b4abea","country_cn":"俄罗斯","type_cn":"科考站","season_cn":"常年站","status_cn":"运行中","name_cn":"别林斯高晋站","label":false},{"name":"Bunger Oasis","country":"Russia","type":"Station","season":"Seasonal","status":"Open","year":null,"elev":34.5,"elev_src":"dem","map_elev":29.0,"lat":-66.26667,"lon":100.73333,"x":2568964.5,"y":-486959.0,"color":"#8d84cf","color_hi":"#b4abea","country_cn":"俄罗斯","type_cn":"科考站","season_cn":"夏季站","status_cn":"运行中","name_cn":"","label":false},{"name":"Druzhnaya IV","country":"Russia","type":"Station","season":"Seasonal","status":"Open","year":null,"elev":42.0,"elev_src":"dem","map_elev":20.0,"lat":-69.74783,"lon":73.70921,"x":2133480.8,"y":623501.0,"color":"#8d84cf","color_hi":"#b4abea","country_cn":"俄罗斯","type_cn":"科考站","season_cn":"夏季站","status_cn":"运行中","name_cn":"","label":false},{"name":"Leningradskaya","country":"Russia","type":"Station","season":"Seasonal","status":"Open","year":1971,"elev":162.8,"elev_src":"dem","map_elev":300.0,"lat":-69.5015,"lon":159.39115,"x":792080.6,"y":-2106308.2,"color":"#8d84cf","color_hi":"#b4abea","country_cn":"俄罗斯","type_cn":"科考站","season_cn":"夏季站","status_cn":"运行中","name_cn":"","label":false},{"name":"Mirny","country":"Russia","type":"Station","season":"Year-Round","status":"Open","year":1956,"elev":15.6,"elev_src":"dem","map_elev":35.0,"lat":-66.55318,"lon":93.00956,"x":2578713.7,"y":-135576.1,"color":"#8d84cf","color_hi":"#b4abea","country_cn":"俄罗斯","type_cn":"科考站","season_cn":"常年站","status_cn":"运行中","name_cn":"和平站","label":true},{"name":"Molodezhnaya","country":"Russia","type":"Station","season":"Seasonal","status":"Open","year":1963,"elev":69.3,"elev_src":"dem","map_elev":40.0,"lat":-67.66544,"lon":45.84204,"x":1762465.6,"y":1711408.7,"color":"#8d84cf","color_hi":"#b4abea","country_cn":"俄罗斯","type_cn":"科考站","season_cn":"夏季站","status_cn":"运行中","name_cn":"","label":false},{"name":"Novolazarevskaya","country":"Russia","type":"Station","season":"Year-Round","status":"Open","year":1961,"elev":158.0,"elev_src":"dem","map_elev":102.0,"lat":-70.7758,"lon":11.83215,"x":432191.1,"y":2062998.3,"color":"#8d84cf","color_hi":"#b4abea","country_cn":"俄罗斯","type_cn":"科考站","season_cn":"常年站","status_cn":"运行中","name_cn":"新拉扎列夫站","label":false},{"name":"Progress","country":"Russia","type":"Station","season":"Year-Round","status":"Open","year":1989,"elev":25.9,"elev_src":"dem","map_elev":15.0,"lat":-69.37795,"lon":76.38825,"x":2200570.4,"y":532851.8,"color":"#8d84cf","color_hi":"#b4abea","country_cn":"俄罗斯","type_cn":"科考站","season_cn":"常年站","status_cn":"运行中","name_cn":"进步站","label":false},{"name":"Russkaya","country":"Russia","type":"Station","season":"Seasonal","status":"Open","year":1980,"elev":126.0,"elev_src":"comnap","map_elev":126.0,"lat":-74.76573,"lon":-136.80007,"x":-1139542.1,"y":-1213492.2,"color":"#8d84cf","color_hi":"#b4abea","country_cn":"俄罗斯","type_cn":"科考站","season_cn":"夏季站","status_cn":"运行中","name_cn":"","label":false},{"name":"Soyuz","country":"Russia","type":"Station","season":"Seasonal","status":"Temporarily Closed","year":1982,"elev":50.7,"elev_src":"dem","map_elev":336.0,"lat":-70.57658,"lon":68.79494,"x":1985811.1,"y":770447.2,"color":"#8d84cf","color_hi":"#b4abea","country_cn":"俄罗斯","type_cn":"科考站","season_cn":"夏季站","status_cn":"临时关闭","name_cn":"","label":false},{"name":"Vostok","country":"Russia","type":"Station","season":"Year-Round","status":"Open","year":1957,"elev":3460.0,"elev_src":"dem","map_elev":3488.0,"lat":-78.46418,"lon":106.83688,"x":1203571.1,"y":-364225.1,"color":"#8d84cf","color_hi":"#b4abea","country_cn":"俄罗斯","type_cn":"科考站","season_cn":"常年站","status_cn":"运行中","name_cn":"东方站","label":true},{"name":"SANAE IV","country":"South Africa","type":"Station","season":"Year-Round","status":"Open","year":1962,"elev":723.9,"elev_src":"dem","map_elev":850.0,"lat":-71.67287,"lon":-2.84032,"x":-99489.7,"y":2005288.3,"color":"#4fa896","color_hi":"#7ccdb9","country_cn":"南非","type_cn":"科考站","season_cn":"常年站","status_cn":"运行中","name_cn":"南非四世站","label":false},{"name":"SANAP Summer Station","country":"South Africa","type":"Station","season":"Seasonal","status":"Open","year":2010,"elev":40.0,"elev_src":"dem","map_elev":0.0,"lat":-70.65,"lon":-8.25,"x":-304467.0,"y":2099872.8,"color":"#4fa896","color_hi":"#7ccdb9","country_cn":"南非","type_cn":"科考站","season_cn":"夏季站","status_cn":"运行中","name_cn":"","label":false},{"name":"Gabriel de Castilla Station","country":"Spain","type":"Station","season":"Seasonal","status":"Open","year":1990,"elev":43.9,"elev_src":"dem","map_elev":15.0,"lat":-62.9772,"lon":-60.67575,"x":-2606482.9,"y":1464141.2,"color":"#4fa896","color_hi":"#7ccdb9","country_cn":"西班牙","type_cn":"科考站","season_cn":"夏季站","status_cn":"运行中","name_cn":"","label":false},{"name":"International Field Camp Peninsula Byers","country":"Spain","type":"Camp","season":"Seasonal","status":"Open","year":2001,"elev":16.6,"elev_src":"dem","map_elev":10.0,"lat":-62.66377,"lon":-61.09944,"x":-2648726.3,"y":1462209.5,"color":"#4fa896","color_hi":"#7ccdb9","country_cn":"西班牙","type_cn":"营地","season_cn":"夏季站","status_cn":"运行中","name_cn":"","label":false},{"name":"Juan Carlos I","country":"Spain","type":"Station","season":"Seasonal","status":"Open","year":1988,"elev":92.7,"elev_src":"dem","map_elev":12.0,"lat":-62.66341,"lon":-60.38815,"x":-2630406.5,"y":1494998.8,"color":"#4fa896","color_hi":"#7ccdb9","country_cn":"西班牙","type_cn":"科考站","season_cn":"夏季站","status_cn":"运行中","name_cn":"","label":false},{"name":"Svea","country":"Sweden","type":"Refuge","season":"Seasonal","status":"Temporarily Closed","year":null,"elev":1267.3,"elev_src":"dem","map_elev":0.0,"lat":-74.57606,"lon":-11.22487,"x":-328125.8,"y":1653388.9,"color":"#4fa896","color_hi":"#7ccdb9","country_cn":"瑞典","type_cn":"避难所","season_cn":"夏季站","status_cn":"临时关闭","name_cn":"","label":false},{"name":"Wasa","country":"Sweden","type":"Station","season":"Seasonal","status":"Temporarily Closed","year":1989,"elev":296.2,"elev_src":"dem","map_elev":440.0,"lat":-73.0428,"lon":-13.41291,"x":-430406.8,"y":1804854.8,"color":"#4fa896","color_hi":"#7ccdb9","country_cn":"瑞典","type_cn":"科考站","season_cn":"夏季站","status_cn":"临时关闭","name_cn":"","label":false},{"name":"Turkish Scientific Research Camp","country":"Türkiye","type":"Camp","season":"Seasonal","status":"Open","year":2019,"elev":85.8,"elev_src":"dem","map_elev":4.0,"lat":-67.82965,"lon":-67.23775,"x":-2248272.7,"y":943344.4,"color":"#8d84cf","color_hi":"#b4abea","country_cn":"土耳其","type_cn":"营地","season_cn":"夏季站","status_cn":"运行中","name_cn":"","label":false},{"name":"Vernadsky","country":"Ukraine","type":"Station","season":"Year-Round","status":"Open","year":1996,"elev":7.0,"elev_src":"comnap","map_elev":7.0,"lat":-65.24574,"lon":-64.25748,"x":-2459559.3,"y":1185954.7,"color":"#8d84cf","color_hi":"#b4abea","country_cn":"乌克兰","type_cn":"科考站","season_cn":"常年站","status_cn":"运行中","name_cn":"","label":false},{"name":"Fossil Bluff","country":"United Kingdom","type":"Depot","season":"Seasonal","status":"Open","year":1961,"elev":152.6,"elev_src":"dem","map_elev":92.0,"lat":-71.32341,"lon":-68.28906,"x":-1901503.6,"y":757120.6,"color":"#5c9bd6","color_hi":"#8fc0ea","country_cn":"英国","type_cn":"补给站","season_cn":"夏季站","status_cn":"运行中","name_cn":"","label":false},{"name":"Halley VI","country":"United Kingdom","type":"Station","season":"Seasonal","status":"Open","year":1956,"elev":20.0,"elev_src":"dem","map_elev":37.0,"lat":-75.57111,"lon":-25.47389,"x":-677724.2,"y":1422546.3,"color":"#5c9bd6","color_hi":"#8fc0ea","country_cn":"英国","type_cn":"科考站","season_cn":"夏季站","status_cn":"运行中","name_cn":"哈雷站","label":true},{"name":"Rothera","country":"United Kingdom","type":"Station","season":"Year-Round","status":"Open","year":1975,"elev":16.0,"elev_src":"comnap","map_elev":16.0,"lat":-67.56953,"lon":-68.12489,"x":-2289815.6,"y":919344.8,"color":"#5c9bd6","color_hi":"#8fc0ea","country_cn":"英国","type_cn":"科考站","season_cn":"常年站","status_cn":"运行中","name_cn":"罗瑟拉站","label":true},{"name":"Signy","country":"United Kingdom","type":"Station","season":"Seasonal","status":"Open","year":1947,"elev":49.6,"elev_src":"dem","map_elev":5.0,"lat":-60.70829,"lon":-45.59539,"x":-2322564.0,"y":2274788.9,"color":"#5c9bd6","color_hi":"#8fc0ea","country_cn":"英国","type_cn":"科考站","season_cn":"夏季站","status_cn":"运行中","name_cn":"","label":false},{"name":"Sky Blu","country":"United Kingdom","type":"Depot","season":"Seasonal","status":"Open","year":null,"elev":1341.3,"elev_src":"dem","map_elev":1400.0,"lat":-74.85635,"lon":-71.5852,"x":-1569925.9,"y":522695.3,"color":"#5c9bd6","color_hi":"#8fc0ea","country_cn":"英国","type_cn":"补给站","season_cn":"夏季站","status_cn":"运行中","name_cn":"","label":false},{"name":"Amundsen-Scott South Pole","country":"United States","type":"Station","season":"Year-Round","status":"Open","year":1957,"elev":2920.0,"elev_src":"dem","map_elev":2830.0,"lat":-89.98333,"lon":142.26667,"x":1108.3,"y":-1432.2,"color":"#5c9bd6","color_hi":"#8fc0ea","country_cn":"美国","type_cn":"科考站","season_cn":"常年站","status_cn":"运行中","name_cn":"南极点站","label":true},{"name":"Byrd Surface","country":"United States","type":"Camp","season":"Seasonal","status":"Temporarily Closed","year":null,"elev":1480.0,"elev_src":"dem","map_elev":0.0,"lat":-80.01389,"lon":-119.56135,"x":-946075.9,"y":-536602.2,"color":"#5c9bd6","color_hi":"#8fc0ea","country_cn":"美国","type_cn":"营地","season_cn":"夏季站","status_cn":"临时关闭","name_cn":"","label":false},{"name":"Marble Point Refueling Facility","country":"United States","type":"Depot","season":"Seasonal","status":"Open","year":null,"elev":0.0,"elev_src":"coast","map_elev":0.0,"lat":-77.43333,"lon":163.83333,"x":381641.2,"y":-1316475.7,"color":"#5c9bd6","color_hi":"#8fc0ea","country_cn":"美国","type_cn":"补给站","season_cn":"夏季站","status_cn":"运行中","name_cn":"","label":false},{"name":"McMurdo","country":"United States","type":"Station","season":"Year-Round","status":"Open","year":1956,"elev":10.0,"elev_src":"comnap","map_elev":10.0,"lat":-77.85,"lon":166.66667,"x":305542.2,"y":-1289183.8,"color":"#5c9bd6","color_hi":"#8fc0ea","country_cn":"美国","type_cn":"科考站","season_cn":"常年站","status_cn":"运行中","name_cn":"麦克默多站","label":true},{"name":"Palmer","country":"United States","type":"Station","season":"Year-Round","status":"Open","year":1965,"elev":15.7,"elev_src":"dem","map_elev":10.0,"lat":-64.77417,"lon":-64.05306,"x":-2503559.5,"y":1218199.1,"color":"#5c9bd6","color_hi":"#8fc0ea","country_cn":"美国","type_cn":"科考站","season_cn":"常年站","status_cn":"运行中","name_cn":"","label":false},{"name":"Siple Dome","country":"United States","type":"Camp","season":"Seasonal","status":"Open","year":1973,"elev":600.0,"elev_src":"dem","map_elev":0.0,"lat":-81.66667,"lon":-149.01667,"x":-466898.9,"y":-777562.6,"color":"#5c9bd6","color_hi":"#8fc0ea","country_cn":"美国","type_cn":"营地","season_cn":"夏季站","status_cn":"运行中","name_cn":"","label":false},{"name":"WAIS Divide","country":"United States","type":"Camp","season":"Seasonal","status":"Open","year":2005,"elev":1760.0,"elev_src":"dem","map_elev":0.0,"lat":-79.48333,"lon":-112.08333,"x":-1061696.3,"y":-430750.4,"color":"#5c9bd6","color_hi":"#8fc0ea","country_cn":"美国","type_cn":"营地","season_cn":"夏季站","status_cn":"运行中","name_cn":"","label":false},{"name":"Artigas","country":"Uruguay","type":"Station","season":"Year-Round","status":"Open","year":1984,"elev":20.0,"elev_src":"dem","map_elev":17.0,"lat":-62.18455,"lon":-58.90244,"x":-2637891.4,"y":1591124.5,"color":"#d08a45","color_hi":"#ecb072","country_cn":"乌拉圭","type_cn":"科考站","season_cn":"常年站","status_cn":"运行中","name_cn":"","label":false},{"name":"Ruperto Elichiribehety","country":"Uruguay","type":"Station","season":"Seasonal","status":"Open","year":1997,"elev":125.6,"elev_src":"dem","map_elev":28.0,"lat":-63.40237,"lon":-56.99091,"x":-2466142.3,"y":1602088.0,"color":"#d08a45","color_hi":"#ecb072","country_cn":"乌拉圭","type_cn":"科考站","season_cn":"夏季站","status_cn":"运行中","name_cn":"","label":false}];
  const EXPEDITIONS = [{"id":"amundsen","name":"阿蒙森南极点探险","name_en":"Amundsen South Pole Expedition","nation":"挪威","years":"1910–1912","leader":"罗尔德·阿蒙森","leader_en":"Roald Amundsen","party":"5 人 · 52 只格陵兰犬","distance_km":3000,"duration":"99 天","color":"#f7bd4c","result":"1911 年 12 月 14 日成为人类首次抵达南极点","summary":"阿蒙森放弃原定的北极计划，转向南极。他选择鲸湾作为基地，比斯科特更靠近极点 96 km，并依靠雪橇犬与周密布设的补给库快速推进。1911 年 10 月 19 日出发，翻越阿克塞尔·海伯格冰川登上极地高原，12 月 14 日抵达南极点，全员于次年 1 月 25 日安全返回。","points":[[-333170.8,-1193283.8],[-325257.6,-1119544.1],[-318445.3,-1041587.5],[-309532.7,-952643.7],[-290096.6,-867007.4],[-254532.2,-832537.3],[-242049.0,-744950.3],[-233715.0,-678757.6],[-217804.6,-615061.3],[-189510.2,-544199.1],[-172484.7,-515502.4],[-145566.8,-476127.5],[-148703.3,-408558.8],[-144383.9,-340147.1],[-138142.5,-271119.9],[-123126.8,-204917.5],[-99719.0,-142413.5],[-72704.4,-80746.5],[-47048.2,-27163.3],[-21400.4,3773.5],[0.0,0.0]],"waypoints":[{"name":"鲸湾 · 弗兰姆海姆基地","date":"1911-01 建立","x":-333170.8,"y":-1193283.8,"lat":-78.6333,"lon":-164.4},{"name":"南纬 80° 补给库","date":"1911-02 布设","x":-318445.3,"y":-1041587.5,"lat":-80.0,"lon":-163.0},{"name":"南纬 82° 主补给库","date":"1911-03 布设","x":-254532.2,"y":-832537.3,"lat":-82.0,"lon":-163.0},{"name":"阿克塞尔·海伯格冰川","date":"1911-11 翻越","x":-145566.8,"y":-476127.5,"lat":-85.42,"lon":-163.0},{"name":"南极点","date":"1911-12-14 抵达","x":0.0,"y":0.0,"lat":-90.0,"lon":0.0}]},{"id":"scott","name":"斯科特南极点探险","name_en":"Scott's Terra Nova Expedition","nation":"英国","years":"1910–1913","leader":"罗伯特·斯科特","leader_en":"Robert Falcon Scott","party":"5 人极点小队","distance_km":2900,"duration":"145 天（未返回）","color":"#7fc6ef","result":"1912 年 1 月 17 日抵达南极点，返程全员遇难","summary":"斯科特从埃文斯角出发，经罗斯冰架与比尔德莫尔冰川登上极地高原。1912 年 1 月 17 日抵达南极点，见到阿蒙森的帐篷与信件。返程遭遇极端低温与暴风雪，队员相继倒下，1912 年 3 月 29 日最后三人在距“一吨补给库”仅 18 km 处遇难。","points":[[317136.7,-1310885.9],[285014.7,-1254497.1],[249226.5,-1172518.3],[218271.2,-1122908.1],[192666.7,-1049758.5],[170141.6,-964920.9],[151897.1,-879390.2],[133275.9,-805054.6],[115709.9,-730563.4],[107696.1,-679966.2],[125741.6,-618039.6],[144282.1,-557897.3],[158931.3,-519840.9],[151765.7,-453579.7],[134239.8,-379081.5],[119490.0,-303342.9],[101656.8,-228325.0],[78928.4,-154905.7],[51820.3,-82929.9],[37638.5,-21730.6],[0.0,0.0]],"waypoints":[{"name":"埃文斯角基地","date":"1911-01 建立","x":317136.7,"y":-1310885.9,"lat":-77.6333,"lon":166.4},{"name":"一吨补给库","date":"1911-02 布设","x":218271.2,"y":-1122908.1,"lat":-79.5,"lon":169.0},{"name":"比尔德莫尔冰川下端","date":"1911-12 抵达","x":107696.1,"y":-679966.2,"lat":-83.67,"lon":171.0},{"name":"极地高原","date":"1911-12 登上","x":158931.3,"y":-519840.9,"lat":-85.0,"lon":163.0},{"name":"南极点","date":"1912-01-17 抵达","x":0.0,"y":0.0,"lat":-90.0,"lon":0.0}]},{"id":"shackleton","name":"沙克尔顿 Nimrod 探险","name_en":"Shackleton's Nimrod Expedition","nation":"英国","years":"1907–1909","leader":"欧内斯特·沙克尔顿","leader_en":"Ernest Shackleton","party":"4 人极点小队","distance_km":2700,"duration":"126 天","color":"#5fd6b6","result":"抵达南纬 88°23′，创下当时最南纪录，距极点仅 180 km","summary":"沙克尔顿从罗伊兹角出发，沿罗斯冰架前进，首次翻越比尔德莫尔冰川登上极地高原。1909 年 1 月 9 日抵达南纬 88°23′，距南极点约 180 km。因补给耗尽与队员健康状况恶化，他做出折返决定——“活着的驴子胜过死去的狮子”。此行发现南极高原的存在。","points":[[324584.4,-1318490.3],[276066.8,-1245256.7],[234614.7,-1153168.3],[198487.2,-1070941.0],[173938.0,-986451.3],[154041.9,-901182.0],[133633.8,-816053.2],[117415.4,-741331.8],[106332.4,-671356.2],[126601.4,-595612.6],[149834.6,-522535.4],[144439.5,-444539.1],[126979.1,-358578.1],[105150.1,-273925.3],[81411.8,-201501.2],[54284.9,-167071.7]],"waypoints":[{"name":"罗伊兹角基地","date":"1908-02 建立","x":324584.4,"y":-1318490.3,"lat":-77.55,"lon":166.17},{"name":"比尔德莫尔冰川","date":"1908-12 首次翻越","x":106332.4,"y":-671356.2,"lat":-83.75,"lon":171.0},{"name":"折返点 88°23′S","date":"1909-01-09","x":54284.9,"y":-167071.7,"lat":-88.3833,"lon":162.0}]},{"id":"endurance","name":"沙克尔顿 Endurance 探险","name_en":"Shackleton's Imperial Trans-Antarctic Expedition","nation":"英国","years":"1914–1916","leader":"欧内斯特·沙克尔顿","leader_en":"Ernest Shackleton","party":"28 人","distance_km":1300,"duration":"约 2 年","color":"#f2795a","result":"“坚忍号”沉没，28 人全部生还","summary":"沙克尔顿计划徒步横穿南极大陆，却在威德尔海被浮冰围困。坚忍号在冰中漂流 10 个月后于 1915 年 11 月 21 日沉没。队员在浮冰上扎营漂流数月，1916 年 4 月登上荒芜的大象岛。沙克尔顿率 5 人乘救生艇“詹姆斯·凯尔德号”航行 1300 km 到南乔治亚岛，再翻越冰川抵达捕鲸站求救，最终 28 人无一死亡。","points":[[-2383884.6,3220459.4],[-1863864.9,2763293.3],[-1362238.2,2267145.2],[-985669.8,1707230.1],[-832449.2,1281859.3],[-861487.5,1185735.9],[-1021289.7,1195776.6],[-1226148.6,1247737.8],[-1448457.2,1304196.8],[-1648628.6,1344588.7],[-1761734.2,1356718.0],[-1885913.1,1441889.4],[-2083301.1,1535942.0],[-2341455.4,1663985.8],[-2515675.3,1754959.4],[-2625362.3,1829435.3],[-2732110.2,2292512.6],[-2624763.7,2718022.3],[-2517427.9,3021510.9],[-2441102.6,3204405.1],[-2402712.9,3225836.1]],"waypoints":[{"name":"南乔治亚 · 格里特维肯","date":"1914-12-05 启航","x":-2383884.6,"y":3220459.4,"lat":-54.28,"lon":-36.51},{"name":"威德尔海","date":"1915-01 进入","x":-832449.2,"y":1281859.3,"lat":-76.0,"lon":-33.0},{"name":"被浮冰围困","date":"1915-01-19","x":-861487.5,"y":1185735.9,"lat":-76.57,"lon":-36.0},{"name":"坚忍号沉没","date":"1915-11-21","x":-1761734.2,"y":1356718.0,"lat":-69.74,"lon":-52.4},{"name":"大象岛","date":"1916-04-15 登陆","x":-2625362.3,"y":1829435.3,"lat":-61.15,"lon":-55.13},{"name":"南乔治亚 · 王湾","date":"1916-05-10 登陆","x":-2441102.6,"y":3204405.1,"lat":-54.1,"lon":-37.3},{"name":"斯特罗姆内斯捕鲸站","date":"1916-05-20 抵达","x":-2402712.9,"y":3225836.1,"lat":-54.15,"lon":-36.68}]},{"id":"byrd","name":"伯德飞越南极点","name_en":"Byrd's South Pole Flight","nation":"美国","years":"1929","leader":"理查德·伯德","leader_en":"Richard E. Byrd","party":"3 人机组","distance_km":2570,"duration":"15 小时 51 分","color":"#b3a2f2","result":"人类首次飞越南极点","summary":"1929 年 11 月 29 日，伯德率机组驾驶福特三引擎飞机从“小美洲”基地起飞，沿经线飞向南极点，在极点投下美国国旗后返航，全程 15 小时 51 分。这是人类第一次以航空方式抵达南极点，也开启了南极的航空时代。","points":[[-344898.5,-1197517.1],[-489903.2,-848537.2],[-541569.4,-454430.7],[-428174.0,-75498.6],[-169385.8,97794.9],[-32596.0,56458.0],[0.0,0.0]],"waypoints":[{"name":"小美洲基地","date":"1929-11-29 起飞","x":-344898.5,"y":-1197517.1,"lat":-78.567,"lon":-163.933},{"name":"南极点（空投旗帜）","date":"1929-11-29","x":0.0,"y":0.0,"lat":-90.0,"lon":0.0}]},{"id":"fuchs","name":"富克斯—希拉里横穿南极","name_en":"Commonwealth Trans-Antarctic Expedition","nation":"英联邦","years":"1957–1958","leader":"维维安·富克斯 / 埃德蒙·希拉里","leader_en":"Vivian Fuchs / Edmund Hillary","party":"两队 · 雪地车与犬队","distance_km":3473,"duration":"99 天","color":"#e291c8","result":"人类首次经南极点陆路横穿南极大陆","summary":"1957 年 11 月 24 日，富克斯率队从威德尔海的沙克尔顿基地出发，使用改装雪地车与雪橇犬，经南极点于 1958 年 1 月 19 日抵达，3 月 2 日到达罗斯岛的斯科特基地，全程 3473 km、历时 99 天，完成人类首次经南极点陆路横穿南极大陆。希拉里分队此前已从斯科特基地先行抵达南极点。","points":[[-791599.1,1044141.6],[-639674.8,948357.0],[-448533.7,809176.1],[-287550.1,645848.0],[-166346.3,483104.6],[-73340.5,317672.7],[-24195.9,172162.8],[-5305.5,75872.3],[0.0,0.0],[38028.8,65867.8],[142413.5,99719.0],[321075.7,56614.3],[493531.5,-132241.4],[579114.8,-405500.6],[594690.9,-708725.0],[537040.3,-1010026.0],[304342.0,-1289467.6]],"waypoints":[{"name":"沙克尔顿基地（瓦塞尔湾）","date":"1957-11-24 出发","x":-791599.1,"y":1044141.6,"lat":-77.983,"lon":-37.167},{"name":"南极点","date":"1958-01-19 抵达","x":0.0,"y":0.0,"lat":-90.0,"lon":0.0},{"name":"斯科特基地","date":"1958-03-02 抵达","x":304342.0,"y":-1289467.6,"lat":-77.85,"lon":166.72}]}];

  const worldW = 1000;
  const spanX = BOUNDS[2] - BOUNDS[0], spanY = BOUNDS[3] - BOUNDS[1];
  const worldH = worldW * spanY / spanX;
  const unitsPerM = worldW / spanX;
  const exaggeration = 40;
  const vertScale = unitsPerM * exaggeration;
  // 网格密度按设备分级：小屏/触控设备用 1024×1099（约 113 万顶点），
  // 桌面用 1536×1649；顶点缓冲约 142 MB，比 2048 时省四成，显存吃紧的机器不易丢失上下文
  const coarse = window.innerWidth <= 680 ||
    (window.matchMedia && window.matchMedia("(pointer: coarse)").matches);
  const SEG_X = coarse ? 1024 : 1536, SEG_Y = Math.round(SEG_X * IMG_H / IMG_W);

  const toWorldX = m => (m - BOUNDS[0]) / spanX * worldW - worldW / 2;
  const toWorldY = m => (m - BOUNDS[1]) / spanY * worldH - worldH / 2;

  const app = document.getElementById("app");
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.95;
  renderer.setClearColor(0x000000, 0);
  app.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0x102436, 1150, 7600);

  // 天空穹顶：地平线颜色与海面雾色一致，远处海面自然融进天光，不出现“世界边缘”
  const skyCvs = document.createElement("canvas");
  skyCvs.width = 8; skyCvs.height = 512;
  const skc = skyCvs.getContext("2d");
  const skg = skc.createLinearGradient(0, 0, 0, 512);
  skg.addColorStop(0, "#03060a");
  skg.addColorStop(0.30, "#081420");
  skg.addColorStop(0.46, "#0e2131");
  skg.addColorStop(0.5, "#102436");
  skg.addColorStop(0.57, "#0d1e2c");
  skg.addColorStop(1, "#081521");
  skc.fillStyle = skg; skc.fillRect(0, 0, 8, 512);
  const skyTex = new THREE.CanvasTexture(skyCvs);
  skyTex.colorSpace = THREE.SRGBColorSpace;
  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(40000, 32, 24),
    // 不参与色调映射：地平线处输出与雾色完全一致的 #102436，海面与天空之间没有接缝
    new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide, fog: false, depthWrite: false, toneMapped: false })
  );
  // 场景是 Z 轴朝上，把球体的极轴转到 Z 轴，渐变才按“仰角”分布
  sky.rotation.x = Math.PI / 2;
  sky.renderOrder = -1;
  scene.add(sky);
  // 极地夜空：一层很淡的星点，给空旷的天顶一点纵深（不抢主体）
  (function stars() {
    const n = 1100, pos = new Float32Array(n * 3);
    let seed = 9917;
    const rnd = function () { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    for (let i = 0; i < n; i++) {
      const z = 0.10 + rnd() * 0.90;
      const a = rnd() * Math.PI * 2;
      const r = Math.sqrt(Math.max(0, 1 - z * z));
      pos[i * 3] = Math.cos(a) * r * 37000;
      pos[i * 3 + 1] = Math.sin(a) * r * 37000;
      pos[i * 3 + 2] = z * 37000;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const m = new THREE.PointsMaterial({
      color: 0xd8e6f2, size: 1.5, sizeAttenuation: false,
      transparent: true, opacity: 0.55, depthWrite: false, fog: false
    });
    const p = new THREE.Points(g, m);
    p.renderOrder = -1;
    scene.add(p);
  })();
  // 极地月光：方向与场景主光一致，天穹上的月盘/月晕与海面反射共用同一个方向
  const moonDir = new THREE.Vector3(-766, -528, 366).normalize();
  (function moonGlow() {
    const S = 256, c = document.createElement("canvas");
    c.width = c.height = S;
    const g = c.getContext("2d");
    const rg = g.createRadialGradient(128, 128, 0, 128, 128, 128);
    rg.addColorStop(0.00, "rgba(255,255,255,1)");
    rg.addColorStop(0.055, "rgba(238,246,255,0.92)");
    rg.addColorStop(0.11, "rgba(198,222,246,0.50)");
    rg.addColorStop(0.26, "rgba(146,184,222,0.16)");
    rg.addColorStop(1.00, "rgba(120,160,200,0)");
    g.fillStyle = rg; g.fillRect(0, 0, S, S);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({
      map: tex, transparent: true, depthWrite: false, fog: false,
      toneMapped: false, blending: THREE.AdditiveBlending
    }));
    sprite.position.copy(moonDir).multiplyScalar(26000);
    sprite.scale.setScalar(8200);
    sprite.renderOrder = -1;
    scene.add(sprite);
  })();
  // near 抬高到 50、far 收到 42000：深度精度提升约 5 倍，远处山坡与海面不再闪烁
  const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 50, 42000);
  camera.up.set(0, 0, 1);
  camera.position.set(640, -930, 400);

  const controls = new THREE.OrbitControls(camera, renderer.domElement);
  controls.target.set(0, 30, 0);
  controls.enableDamping = true;
  controls.dampingFactor = 0.09;
  // 滚轮缩放收敛：每格只推 42%，接近站点时不再一冲而过
  controls.zoomSpeed = 0.42;
  controls.rotateSpeed = 0.55;
  controls.minDistance = 90;
  controls.maxDistance = 3400;
  controls.maxPolarAngle = Math.PI / 2 - 0.02;
  // 缓慢自转，静止时也能感受到体积与景深；用户一动即停
  controls.autoRotate = true;
  controls.autoRotateSpeed = 0.2;
  renderer.domElement.addEventListener("pointerdown", function () { controls.autoRotate = false; }, { once: true });
  controls.update();

  // 极地低角度侧光：拉长阴影、突出冰盖起伏
  scene.add(new THREE.HemisphereLight(0xbcd6e8, 0x0a141c, 0.16));
  const sun = new THREE.DirectionalLight(0xfff2e0, 2.8);
  sun.position.set(-900, -620, 430);
  scene.add(sun);
  const rim = new THREE.DirectionalLight(0x93bcdd, 0.5);
  rim.position.set(640, 780, 300);
  scene.add(rim);

  const stationPicks = [];
  const expPicks = [];
  const tooltip = document.getElementById("tooltip");
  const labelLayer = document.getElementById("labels");
  let hovered = null, focusTarget = null, elevSample = null;
  // 剖面绘制依赖 .then 内的地形与路线数据，通过外层引用回调
  let renderProfileFn = null;
  // 垂直夸大倍率（相对烘焙时的 40×）；地形与贴地要素统一跟随
  let vertMul = 1;
  let overlaysDirty = true;
  let lastCamSig = "";
  let lastOverlayT = 0;
  // 动态画质：按实时帧率在 1.0–1.6 之间调整渲染像素比
  const prMax = Math.min(window.devicePixelRatio || 1, 1.6);
  let prCur = prMax, fpsFrames = 0, fpsT = performance.now(), fpsLow = 0, fpsHigh = 0;

  const loadingEl = document.getElementById("loading");
  const loadFill = document.getElementById("loadFill");
  const loadText = document.getElementById("loadText");
  const loadSub = document.getElementById("loadSub");
  let loadShown = 0;
  function setLoad(p, t, sub) {
    loadShown = Math.max(loadShown, p);
    if (loadFill) loadFill.style.width = loadShown + "%";
    if (t && loadText) loadText.textContent = t;
    if (sub && loadSub) loadSub.textContent = sub;
  }
  setLoad(6, "正在载入南极数据…");

  const infoBox = document.getElementById("info");
  const elKind = document.getElementById("infoKind");
  const elName = document.getElementById("infoName");
  const elSub = document.getElementById("infoSub");
  const elResult = document.getElementById("infoResult");
  const elRows = document.getElementById("infoRows");
  const elSummary = document.getElementById("infoSummary");
  const elWp = document.getElementById("wpList");
  const profileEl = document.getElementById("profile");

  document.getElementById("infoClose").addEventListener("click", function () {
    infoBox.classList.remove("show");
  });

  function num(v, d) { return Number(v).toFixed(d === undefined ? 0 : d); }

  // ---------- 站点中文名与补充信息 ----------
  const ZH_NAME = {
    "Syowa": "昭和站", "Dumont d'Urville": "迪蒙迪维尔站", "Palmer": "帕尔默站",
    "Byrd Surface": "伯德站", "Mario Zucchelli": "马里奥·祖凯利站", "Gondwana": "冈瓦纳站",
    "Kohnen": "科嫩站", "King Sejong": "世宗王站", "Molodezhnaya": "青年站",
    "Leningradskaya": "列宁格勒站", "Russkaya": "俄罗斯站", "Soyuz": "联盟站",
    "Druzhnaya IV": "德鲁日纳亚 4 站", "Bunger Oasis": "邦格绿洲站", "Fossil Bluff": "化石崖站",
    "Sky Blu": "天空蓝站", "Signy": "西格尼站", "Vernadsky": "维尔纳茨基站",
    "Artigas": "阿蒂加斯站", "Orcadas": "奥尔卡达斯站", "San Martin Antartic Base": "圣马丁站",
    "O'Higgins Base": "奥希金斯站", "President Eduardo Frei Antarctic Base": "弗雷站",
    "Professor Julio Escudero": "埃斯库德罗站", "Arturo Prat Antarctic Naval Base": "普拉特站",
    "Carvajal": "卡瓦哈尔站", "Yelcho": "耶尔乔站", "Aboa": "阿博阿站", "Wasa": "瓦萨站",
    "Svea": "斯维亚站", "Tor": "托尔站", "SANAP Summer Station": "南非夏季站",
    "Dirck Gerritsz Laboratory": "迪尔克·格里茨实验室", "Machu Picchu": "马丘比丘站",
    "Henryk Arctowski": "阿尔茨托夫斯基站", "Mountain Evening": "晚山站",
    "Turkish Scientific Research Camp": "土耳其科考营地",
    "International Field Camp Peninsula Byers": "拜尔斯半岛国际营地",
    "Gabriel de Castilla Station": "加夫列尔·德卡斯蒂利亚站"
  };
  STATIONS.forEach(function (s) {
    if (!s.name_cn && ZH_NAME[s.name]) s.name_cn = ZH_NAME[s.name];
  });

  const STATION_INFO = {
    "McMurdo": { pop: "约 1000 人（度夏）· 约 150 人（越冬）", focus: "美国南极计划后勤枢纽；罗斯海、冰架与埃里伯斯火山研究", note: "南极规模最大的站点，1962 年曾以核反应堆供电。" },
    "Amundsen-Scott South Pole": { pop: "约 150 人（度夏）· 约 45 人（越冬）", focus: "天体物理、宇宙线与冰芯气候研究", note: "1956 年建站，现站为 2003 年落成的架空结构。" },
    "Vostok": { pop: "约 30 人（度夏）· 约 15 人（越冬）", focus: "深冰芯与地磁观测", note: "1983 年 7 月测得 -89.2 °C，为地球有记录最低气温。" },
    "Concordia": { pop: "约 60 人（度夏）· 13 人（越冬）", focus: "天文观测、冰川学与人体生理研究", note: "法意联合站，位于冰穹 C，海拔 3233 m。" },
    "Zhongshan": { pop: "约 60 人（度夏）· 约 20 人（越冬）", focus: "高空物理、冰川、海洋与生态观测", note: "1989 年建站，是中国东南极考察的核心基地。" },
    "Great Wall": { pop: "约 40 人（度夏）· 约 15 人（越冬）", focus: "极地生态、气象与海洋环境监测", note: "1985 年建成，中国首个南极常年考察站。" },
    "Kunlun": { pop: "约 30 人（仅度夏）", focus: "深冰芯钻探与天文观测", note: "海拔 4087 m，位于冰穹 A，是南极海拔最高的考察站之一。" },
    "Taishan": { pop: "约 20 人（仅度夏）", focus: "内陆考察中转与冰雪观测", note: "2014 年建成，位于伊丽莎白公主地冰盖。" },
    "QinLing": { pop: "约 60 人（度夏）· 约 20 人（越冬）", focus: "海洋、大气、冰川与生态综合观测", note: "2024 年建成，位于罗斯海特拉诺瓦湾。" },
    "Rothera": { pop: "约 100 人（度夏）· 约 20 人（越冬）", focus: "英国南极调查局生物、冰川与大气研究", note: "南极半岛地区最重要的后勤与科研基地之一。" },
    "Neumayer III": { pop: "约 50 人（度夏）· 9 人（越冬）", focus: "气象、冰盖与地球物理长期观测", note: "德国站，站体架于液压支柱上以随积雪抬升。" },
    "Halley VI": { pop: "约 70 人（度夏）· 13 人（越冬）", focus: "大气臭氧、空间天气与冰架监测", note: "模块化可移动站，因布伦特冰架裂隙多次整体迁移。" },
    "Casey": { pop: "约 100 人（度夏）· 约 20 人（越冬）", focus: "东南极冰川、海洋与空间物理", note: "澳大利亚站，位于文森湾。" },
    "Davis": { pop: "约 100 人（度夏）· 约 20 人（越冬）", focus: "冰川、海洋与极地生态", note: "澳大利亚站，普里兹湾地区主要考察基地。" },
    "Mawson": { pop: "约 60 人（度夏）· 约 20 人（越冬）", focus: "地球物理、冰川与大气科学", note: "澳大利亚历史最悠久的连续运行站点之一。" },
    "Palmer": { pop: "约 50 人（度夏）· 约 20 人（越冬）", focus: "南大洋生态、海洋酸化与渔业研究", note: "美国站，位于帕尔默群岛。" },
    "Troll Station": { pop: "约 50 人（度夏）· 7 人（越冬）", focus: "大气、冰盖与空间天气监测", note: "挪威站，夏季跑道可起降大型运输机。" },
    "Syowa": { pop: "约 100 人（度夏）· 约 30 人（越冬）", focus: "极光、大气、海洋与地球科学", note: "日本站，1957 年建站。" },
    "Dumont d'Urville": { pop: "约 100 人（度夏）· 约 30 人（越冬）", focus: "企鹅生态、冰川与大气科学", note: "法国站，邻近阿德利企鹅栖息地。" },
    "SANAE IV": { pop: "约 80 人（度夏）· 约 10 人（越冬）", focus: "空间物理与地球科学", note: "南非站，位于毛德王后地。" },
    "Scott Base": { pop: "约 85 人（度夏）· 约 10 人（越冬）", focus: "新西兰南极研究后勤与罗斯海科学", note: "1957 年建站，与麦克默多站隔湾相望。" }
  };

  function showStation(s) {
    elKind.textContent = "科考设施";
    elName.textContent = s.name;
    elSub.textContent = (s.name_cn ? s.name_cn + " · " : "") + s.country_cn;
    elResult.style.display = "none";
    elSummary.style.display = "none";
    elWp.style.display = "none";
    document.getElementById("profile").style.display = "none";
    const rows = [];
    rows.push("<div><b>国家</b><span id='swatch' style='background:" + s.color + "'></span>" + s.country_cn + "</div>");
    rows.push("<div><b>类型</b>" + s.type_cn + " · " + s.season_cn + "</div>");
    rows.push("<div><b>状态</b>" + s.status_cn + (s.year ? " · 建于 " + s.year : "") + "</div>");
    rows.push("<div><b>坐标</b>" + Math.abs(s.lat).toFixed(2) + "°S " + Math.abs(s.lon).toFixed(2) + (s.lon >= 0 ? "°E" : "°W") + "</div>");
    var note = "地形采样";
    if (s.elev_src === "comnap") note = "COMNAP 官方值";
    else if (s.elev_src === "coast") note = "海岸站";
    rows.push("<div><b>海拔</b>" + num(s.elev) + " m <span style='color:#7d94a3;font-size:10px'>(" + note + ")</span></div>");
    const extra = STATION_INFO[s.name];
    if (extra) {
      if (extra.pop) rows.push("<div><b>规模</b>" + extra.pop + "</div>");
      if (extra.focus) rows.push("<div><b>研究</b>" + extra.focus + "</div>");
      if (extra.note) rows.push("<div><b>备注</b>" + extra.note + "</div>");
    }
    elRows.innerHTML = rows.join("");
    infoBox.classList.add("show");
    infoBox.scrollTop = 0;
  }

  // ---------- 科考站名录（国家筛选 + 点击定位） ----------
  const stPanel = document.getElementById("stations");
  const stList = document.getElementById("stList");
  const stFilter = document.getElementById("stFilter");
  const stCount = document.getElementById("stCount");
  const stationMeshByName = new Map();
  let stActive = null, fly = null;
  // 当前搜索命中的站点集合，用于地图点亮与标签优先显示
  let stHitSet = {};
  let syncMobileRows = null;
  let refreshOverlays = null;

  // 国家顺序按站点数量降序，常用国家排在前面
  const countryRank = new Map();
  (function buildCountryFilter() {
    const counts = new Map();
    STATIONS.forEach(function (s) { counts.set(s.country_cn, (counts.get(s.country_cn) || 0) + 1); });
    const arr = Array.from(counts.entries()).sort(function (a, b) {
      return b[1] - a[1] || a[0].localeCompare(b[0], "zh");
    });
    arr.forEach(function (e, i) { countryRank.set(e[0], i); });
    stFilter.innerHTML = '<option value="">全部国家 · ' + STATIONS.length + ' 站</option>' +
      arr.map(function (e) {
        return '<option value="' + e[0] + '">' + e[0] + ' · ' + e[1] + ' 站</option>';
      }).join("");
  })();

  let stQuery = "", stQuick = "all";
  function renderStationList() {
    const cf = stFilter.value;
    const q = stQuery.trim().toLowerCase();
    const list = STATIONS.filter(function (s) {
      if (cf && s.country_cn !== cf) return false;
      if (stQuick === "year" && s.season !== "Year-Round") return false;
      if (stQuick === "season" && s.season !== "Seasonal") return false;
      if (stQuick === "china" && s.country !== "China") return false;
      if (!q) return true;
      return (s.name + " " + (s.name_cn || "") + " " + s.country_cn + " " + s.country).toLowerCase().indexOf(q) >= 0;
    })
      .sort(function (a, b) {
        return (countryRank.get(a.country_cn) - countryRank.get(b.country_cn)) || a.name.localeCompare(b.name);
      });
    stCount.textContent = cf ? list.length + " / " + STATIONS.length : String(list.length);
    // 搜索命中：地图上的站点同步点亮，标签优先显示
    const hitSet = {};
    if (q) list.forEach(function (s) { hitSet[s.name] = true; });
    stHitSet = hitSet;
    stationPicks.forEach(function (m) {
      const on = !!hitSet[m.userData.station.name];
      m.userData.hit = on;
      if (!m.userData.selected) m.material.emissiveIntensity = on ? 0.35 : 0;
    });
    overlaysDirty = true;
    if (refreshOverlays) refreshOverlays();
    stList.innerHTML = "";
    list.forEach(function (s) {
      const item = document.createElement("button");
      item.type = "button";
      item.className = "stItem" + (stActive === s ? " on" : "");
      item.dataset.name = s.name;
      item.title = s.name + " · " + s.country_cn;
      item.innerHTML = '<i class="stDot" style="background:' + s.color + '"></i>' +
        '<span class="stName"></span><span class="stMeta">' + s.country_cn + " · " + s.season_cn + "</span>";
      item.querySelector(".stName").textContent = s.name_cn || s.name;
      item.addEventListener("click", function () { selectStation(s, true); });
      stList.appendChild(item);
    });
  }

  // 镜头飞向站房：保持当前方位角，降到低俯角近距离观察
  function flyTo(mesh) {
    const p = mesh.position, u = mesh.userData.unit || 10;
    const tgt = new THREE.Vector3(p.x, p.y, p.z + u * 0.5);
    const d = Math.max(150, Math.min(320, u * 15));
    const az = Math.atan2(camera.position.y - controls.target.y, camera.position.x - controls.target.x);
    const polar = 1.0;
    const hd = d * Math.sin(polar), zd = d * Math.cos(polar);
    controls.autoRotate = false;
    fly = {
      p0: camera.position.clone(), q0: controls.target.clone(),
      p1: new THREE.Vector3(tgt.x + Math.cos(az) * hd, tgt.y + Math.sin(az) * hd, tgt.z + zd),
      q1: tgt, t0: performance.now(), dur: 900
    };
  }

  function selectStation(s, withFly) {
    stActive = s;
    showStation(s);
    Array.prototype.forEach.call(stList.querySelectorAll(".stItem"), function (el) {
      const on = el.dataset.name === s.name;
      el.classList.toggle("on", on);
      if (on && el.scrollIntoView) el.scrollIntoView({ block: "nearest" });
    });
    const tg = document.getElementById("tgStations");
    if (!tg.checked) {
      tg.checked = true;
      tg.dispatchEvent(new Event("change"));
    }
    const mesh = stationMeshByName.get(s.name);
    stationPicks.forEach(function (m) {
      if (m.userData.selected && m !== mesh) {
        m.userData.selected = false;
        m.material.emissiveIntensity = 0;
      }
    });
    if (mesh) {
      mesh.userData.selected = true;
      mesh.material.emissiveIntensity = 0.45;
      if (withFly) flyTo(mesh);
    }
  }

  // 面板贴着图层控制面板下方，高度随视口自适应
  function layoutStations() {
    if (window.innerWidth <= 680) {
      stPanel.style.top = "auto";
      stPanel.style.bottom = "70px";
      stPanel.style.maxHeight = Math.round(window.innerHeight * 0.3) + "px";
      return;
    }
    stPanel.style.bottom = "";
    const layers = document.getElementById("layers");
    const top = layers.offsetTop + layers.offsetHeight + 10;
    stPanel.style.top = top + "px";
    stPanel.style.maxHeight = Math.max(100, window.innerHeight - top - 110) + "px";
  }

  stFilter.addEventListener("change", renderStationList);
  const stSearch = document.getElementById("stSearch");
  stSearch.addEventListener("input", function () { stQuery = stSearch.value; renderStationList(); });
  stSearch.addEventListener("keydown", function (ev) {
    if (ev.key === "Enter") {
      const first = stList.querySelector(".stItem");
      if (first) first.click();
    }
  });
  document.querySelectorAll("#stations .chip").forEach(function (c) {
    c.addEventListener("click", function () {
      stQuick = c.dataset.quick;
      document.querySelectorAll("#stations .chip").forEach(function (x) { x.classList.toggle("on", x === c); });
      renderStationList();
    });
  });
  document.getElementById("stToggle").addEventListener("click", function () {
    const collapsed = stPanel.classList.toggle("collapsed");
    this.textContent = collapsed ? "▸" : "▾";
    layoutStations();
  });
  // 窄屏下图层面板默认收起，点标题展开，把画面留给地图
  document.querySelector("#layers .lhead").addEventListener("click", function () {
    if (window.innerWidth > 680) return;
    document.getElementById("layers").classList.toggle("open");
  });
  layoutStations();
  renderStationList();

  function showExpedition(e) {
    elKind.textContent = "历史探险";
    elName.textContent = e.name;
    elSub.textContent = e.name_en;
    elResult.textContent = e.result;
    elResult.style.display = "block";
    elRows.innerHTML =
      "<div><b>国家</b><span id='swatch' style='background:" + e.color + "'></span>" + e.nation + " · " + e.years + "</div>" +
      "<div><b>领队</b>" + e.leader + "</div>" +
      "<div><b>队伍</b>" + e.party + "</div>" +
      "<div><b>行程</b>" + e.distance_km.toLocaleString() + " km · " + e.duration + "</div>";
    elSummary.textContent = e.summary;
    elSummary.style.display = "block";
    elWp.innerHTML = e.waypoints.map(function (w) {
      return "<li>" + w.name + "<span>" + w.date + "</span></li>";
    }).join("");
    elWp.style.display = "block";
    if (renderProfileFn) renderProfileFn(e);
    infoBox.classList.add("show");
    infoBox.scrollTop = 0;
  }

  // 资源并行下载：按 Content-Length 累计真实字节进度，避免一次性解析十几 MB 的 base64
  let dlKnown = 0, dlLoaded = 0, dlRaf = 0;
  function reportDownload() {
    if (dlRaf) return;
    dlRaf = requestAnimationFrame(function () {
      dlRaf = 0;
      if (dlKnown > 0) setLoad(8 + Math.min(0.99, dlLoaded / dlKnown) * 26);
    });
  }
  function loadBitmap(url) {
    return fetch(url).then(function (res) {
      if (!res.ok) throw new Error("资源加载失败：" + url + "（HTTP " + res.status + "）");
      dlKnown += Number(res.headers.get("content-length")) || 0;
      if (!res.body || !res.body.getReader) {
        return res.blob().then(function (blob) {
          dlLoaded += blob.size;
          reportDownload();
          return createImageBitmap(blob);
        });
      }
      const reader = res.body.getReader(), chunks = [];
      return new Promise(function (resolve, reject) {
        (function pump() {
          reader.read().then(function (r) {
            if (r.done) {
              const blob = new Blob(chunks);
              dlLoaded += blob.size;
              reportDownload();
              createImageBitmap(blob).then(resolve, reject);
              return;
            }
            chunks.push(r.value);
            dlLoaded += r.value.length;
            reportDownload();
            pump();
          }, reject);
        })();
      });
    });
  }

  // 让出一帧，让加载进度真正显示出来（地形网格构建是同步长任务）
  function nextFrame() {
    return new Promise(function (resolve) {
      requestAnimationFrame(function () { setTimeout(resolve, 0); });
    });
  }

  // 世界坐标 -> 高程（米）
  function makeSampler(hData) {
    const R = function (x, y) {
      const k = (y * IMG_W + x) * 4;
      return (hData[k] * 65536 + hData[k + 1] * 256 + hData[k + 2]) / 16777215;
    };
    return function (wx, wy) {
      const u = wx / worldW + 0.5, v = wy / worldH + 0.5;
      const fx = u * (IMG_W - 1), fy = (1 - v) * (IMG_H - 1);
      const x0 = Math.min(IMG_W - 1, Math.max(0, Math.floor(fx)));
      const y0 = Math.min(IMG_H - 1, Math.max(0, Math.floor(fy)));
      const x1 = Math.min(IMG_W - 1, x0 + 1), y1 = Math.min(IMG_H - 1, y0 + 1);
      const tx = fx - x0, ty = fy - y0;
      const hn = (R(x0, y0) * (1 - tx) + R(x1, y0) * tx) * (1 - ty)
               + (R(x0, y1) * (1 - tx) + R(x1, y1) * tx) * ty;
      return HMIN + hn * (HMAX - HMIN);
    };
  }

  // ---------- 站点建筑（低模雪地站房，直接坐落在冰面上） ----------
  function stUnit(s) {
    if (s.name.indexOf("Amundsen-Scott") >= 0) return 5.8;
    if (s.season === "Year-Round") return 3.8;
    return 2.9;
  }

  function hashStr(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return (h >>> 0) / 4294967295;
  }

  Promise.all([loadBitmap(HEIGHT_SRC), loadBitmap(COLOR_SRC)]).then(async function (imgs) {
    setLoad(34, "解码高程与影像…");
    renderProfileFn = renderProfile;
    await nextFrame();
    const hCanvas = document.createElement("canvas");
    hCanvas.width = IMG_W; hCanvas.height = IMG_H;
    const hCtx = hCanvas.getContext("2d", { willReadFrequently: true });
    hCtx.drawImage(imgs[0], 0, 0);
    const hData = hCtx.getImageData(0, 0, IMG_W, IMG_H).data;

    // 海岸修整（形态学清理 + 贴海坡度封顶 + 平滑）已在数据生成阶段烘焙进高程图，
    // 这里不再重复处理，直接使用即可
    elevSample = makeSampler(hData);
    setLoad(46, "生成影像底图…");
    await nextFrame();

    // 地形图层：影像 / 高程分层 / 蓝冰裸岩（切换贴图，不改着色器）
    const layerTex = { photo: null, hypso: null, analysis: null };
    const colorCvs = document.createElement("canvas");
    colorCvs.width = IMG_W; colorCvs.height = IMG_H;
    const colorCtx = colorCvs.getContext("2d");
    colorCtx.drawImage(imgs[1], 0, 0);
    const colorTex = new THREE.CanvasTexture(colorCvs);
    colorTex.colorSpace = THREE.SRGBColorSpace;
    colorTex.anisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 8);
    colorTex.minFilter = THREE.LinearMipmapLinearFilter;
    colorTex.needsUpdate = true;
    layerTex.photo = colorTex;

    // 对比图层单独一张纹理，交由地形着色器按 uCompareMix 混合，拖动滑杆时无需重绘画布
    const cmpCvs = document.createElement("canvas");
    cmpCvs.width = IMG_W; cmpCvs.height = IMG_H;
    const cmpCtx = cmpCvs.getContext("2d");
    const cmpTex = new THREE.CanvasTexture(cmpCvs);
    cmpTex.colorSpace = THREE.SRGBColorSpace;
    cmpTex.anisotropy = colorTex.anisotropy;
    cmpTex.minFilter = THREE.LinearMipmapLinearFilter;
    cmpTex.needsUpdate = true;

    // 由同一份高程派生两张专题贴图（半分辨率，色块面状，不影响观感）
    // 首屏默认显示影像图层，这两张按需在首次切到“高程 / 蓝冰”时再生成，省掉启动期一百多万像素的循环
    let derivedBuilt = false;
    function buildDerivedLayers() {
      if (derivedBuilt) return;
      derivedBuilt = true;
      const W2 = IMG_W >> 1, H2 = IMG_H >> 1;
      const cvA = document.createElement("canvas"), cvB = document.createElement("canvas");
      cvA.width = cvB.width = W2; cvA.height = cvB.height = H2;
      const ga = cvA.getContext("2d"), gb = cvB.getContext("2d");
      const ia = ga.createImageData(W2, H2), ib = gb.createImageData(W2, H2);
      const hAt = function (x, y) {
        const xx = Math.min(IMG_W - 1, Math.max(0, x << 1)), yy = Math.min(IMG_H - 1, Math.max(0, y << 1));
        const k = (yy * IMG_W + xx) * 4;
        return HMIN + (hData[k] * 65536 + hData[k + 1] * 256 + hData[k + 2]) / 16777215 * (HMAX - HMIN);
      };
      const cdx = spanX / (IMG_W >> 1), cdy = spanY / (IMG_H >> 1);
      const STOPS = [
        [0.00, [44, 92, 125]], [0.10, [86, 140, 170]], [0.24, [150, 196, 214]],
        [0.40, [212, 233, 236]], [0.55, [238, 232, 210]], [0.72, [232, 205, 158]],
        [0.88, [205, 160, 108]], [1.00, [170, 120, 78]]
      ];
      for (let y = 0; y < H2; y++) {
        for (let x = 0; x < W2; x++) {
          const o = (y * W2 + x) * 4;
          const e = hAt(x, y);
          if (e <= 0) {
            ia.data[o] = 12; ia.data[o + 1] = 26; ia.data[o + 2] = 38;
            ib.data[o] = 12; ib.data[o + 1] = 26; ib.data[o + 2] = 38;
            ia.data[o + 3] = ib.data[o + 3] = 255;
            continue;
          }
          // 分层设色
          const t = Math.max(0, Math.min(1, e / 4200));
          let s0 = STOPS[0], s1 = STOPS[STOPS.length - 1];
          for (let i = 0; i < STOPS.length - 1; i++) {
            if (t >= STOPS[i][0] && t <= STOPS[i + 1][0]) { s0 = STOPS[i]; s1 = STOPS[i + 1]; break; }
          }
          const f = (t - s0[0]) / Math.max(1e-6, s1[0] - s0[0]);
          let r = s0[1][0] + (s1[1][0] - s0[1][0]) * f;
          let g = s0[1][1] + (s1[1][1] - s0[1][1]) * f;
          let b = s0[1][2] + (s1[1][2] - s0[1][2]) * f;
          // 200 m 等高线：与右/下邻像元跨过等值带就打暗
          const bd = Math.floor(e / 200);
          if (bd !== Math.floor(hAt(x + 1, y) / 200) || bd !== Math.floor(hAt(x, y + 1) / 200)) {
            r *= 0.66; g *= 0.66; b *= 0.66;
          }
          ia.data[o] = r; ia.data[o + 1] = g; ia.data[o + 2] = b; ia.data[o + 3] = 255;

          // 分析图层：坡度 + 海拔 -> 冰架 / 雪 / 蓝冰 / 裸岩
          const gx = (hAt(x + 1, y) - hAt(x - 1, y)) / (2 * cdx);
          const gy = (hAt(x, y - 1) - hAt(x, y + 1)) / (2 * cdy);
          const sl = Math.atan(Math.hypot(gx, gy)) * 180 / Math.PI;
          let ar = 252, ag = 252, ab = 252;
          if (e < 220 && sl < 2.0) { ar = 176; ag = 208; ab = 228; }
          if (sl > 0.8 && sl < 13 && e < 2000) { ar = 79; ag = 158; ab = 214; }
          if (sl >= 8 && e > 120) { ar = 122; ag = 106; ab = 85; }
          ib.data[o] = ar; ib.data[o + 1] = ag; ib.data[o + 2] = ab; ib.data[o + 3] = 255;
        }
      }
      ga.putImageData(ia, 0, 0);
      gb.putImageData(ib, 0, 0);
      layerTex.hypsoCv = cvA;
      layerTex.analysisCv = cvB;
    }

    // Quantarctica 收录的 BEDMAP3 床面高程：预生成专题图，作为“冰下地形”图层
    setLoad(52, "合成专题图层…");
    await nextFrame();
    if (typeof BED_SRC === "string" && BED_SRC) {
      const bimg = new Image();
      bimg.onload = function () {
        const cv = document.createElement("canvas");
        cv.width = IMG_W; cv.height = IMG_H;
        const cx = cv.getContext("2d");
        cx.drawImage(bimg, 0, 0, IMG_W, IMG_H);
        layerTex.bedCv = cv;
      };
      bimg.src = BED_SRC;
    }

    // Quantarctica 专题图层：预生成贴图，已按地形网格重采样对齐
    const themeImg = {};
    const THEME_MODE = { velocity: 4, thickness: 5, accumulation: 6, temperature: 7, shelf: 8 };
    let currentMode = 0;
    if (typeof QLAYER_SRC === "object" && QLAYER_SRC) {
      Object.keys(QLAYER_SRC).forEach(function (key) {
        const im = new Image();
        im.onload = function () {
          themeImg[key] = im;
          if (currentMode === THEME_MODE[key]) applyMode(currentMode);
        };
        im.src = QLAYER_SRC[key];
      });
    }

    // 程序化雪面细节法线：给过于平滑的冰盖补一层细微起伏，避免塑料感
    function makeSnowNormal() {
      const S = 256, cvs = document.createElement("canvas");
      cvs.width = cvs.height = S;
      const ctx = cvs.getContext("2d");
      const img = ctx.createImageData(S, S);
      const field = new Float32Array(S * S);
      let seed = 20240117;
      const rnd = function () { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
      const octave = function (freq, amp) {
        const g = new Float32Array((freq + 1) * (freq + 1));
        for (let i = 0; i < g.length; i++) g[i] = rnd();
        for (let y = 0; y < S; y++) {
          for (let x = 0; x < S; x++) {
            const fx = x / S * freq, fy = y / S * freq;
            const x0 = Math.floor(fx), y0 = Math.floor(fy);
            const tx = fx - x0, ty = fy - y0;
            const sx = tx * tx * (3 - 2 * tx), sy = ty * ty * (3 - 2 * ty);
            const a = g[y0 * (freq + 1) + x0], b = g[y0 * (freq + 1) + x0 + 1];
            const d = g[(y0 + 1) * (freq + 1) + x0], e = g[(y0 + 1) * (freq + 1) + x0 + 1];
            field[y * S + x] += amp * ((a * (1 - sx) + b * sx) * (1 - sy) + (d * (1 - sx) + e * sx) * sy);
          }
        }
      };
      octave(4, 0.6); octave(9, 0.28); octave(17, 0.1);
      const H = function (x, y) { return field[((y + S) % S) * S + ((x + S) % S)]; };
      for (let y = 0; y < S; y++) {
        for (let x = 0; x < S; x++) {
          const dx = (H(x + 1, y) - H(x - 1, y)) * 2.4;
          const dy = (H(x, y + 1) - H(x, y - 1)) * 2.4;
          const len = Math.sqrt(dx * dx + dy * dy + 1);
          const k = (y * S + x) * 4;
          img.data[k] = (-dx / len * 0.5 + 0.5) * 255;
          img.data[k + 1] = (-dy / len * 0.5 + 0.5) * 255;
          img.data[k + 2] = (1 / len * 0.5 + 0.5) * 255;
          img.data[k + 3] = 255;
        }
      }
      ctx.putImageData(img, 0, 0);
      const tex = new THREE.CanvasTexture(cvs);
      tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
      // 细节法线：各向异性拉满，铺贴密度提到一档，近看有雪面起伏、远看不摩尔纹
      tex.repeat.set(46, 49);
      tex.anisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 16);
      return tex;
    }

    // ---------- 地形 ----------
    const geo = new THREE.PlaneGeometry(worldW, worldH, SEG_X, SEG_Y);
    const pos = geo.attributes.position;
    const cols = SEG_X + 1, rows = SEG_Y + 1;
    const cellW = worldW / SEG_X, cellH = worldH / SEG_Y;
    const elevArr = new Float32Array(pos.count);
    for (let i = 0; i < pos.count; i++) {
      const wx = pos.getX(i), wy = pos.getY(i);
      const elev = elevSample(wx, wy);
      elevArr[i] = elev;
      // 海面以下区域沉到海面之下，由海面覆盖（海面不写深度，无 z-fighting）
      pos.setZ(i, elev <= 0 ? -1.2 : Math.max(elev * vertScale, 0));
    }
    pos.needsUpdate = true;
    // 解析法线：直接由高程梯度计算，避免“海面下沉”在海岸处造出陡坎把法线拉黑
    const nrm = geo.attributes.normal;
    for (let j = 0; j < rows; j++) {
      for (let i = 0; i < cols; i++) {
        const k = j * cols + i;
        if (elevArr[k] <= 0) { nrm.setXYZ(k, 0, 0, 1); continue; }
        const i0 = Math.max(0, i - 1), i1 = Math.min(SEG_X, i + 1);
        const j0 = Math.max(0, j - 1), j1 = Math.min(SEG_Y, j + 1);
        const gx = (elevArr[j * cols + i1] - elevArr[j * cols + i0]) * vertScale / ((i1 - i0) * cellW);
        const gy = (elevArr[j0 * cols + i] - elevArr[j1 * cols + i]) * vertScale / ((j1 - j0) * cellH);
        const l = Math.sqrt(gx * gx + gy * gy + 1);
        nrm.setXYZ(k, -gx / l, -gy / l, 1 / l);
      }
    }
    nrm.needsUpdate = true;
    // 真实光照材质 + 按高程分层着色：冰架偏冷灰蓝、内陆高原纯白，拉开层次
    // ---------- 经纬网 ----------
    // EPSG:3031 极射赤面投影下，纬线是以极点为圆心的同心圆、经线是从极点出发的射线，
    // 因此在片元着色器里用世界坐标直接算，线宽按屏幕像素做抗锯齿，贴合起伏地形且不打架
    const POLAR_K = 0.97556; // 由 113 个科考站的投影坐标反算的极射比例因子
    const poleW = { x: toWorldX(0), y: toWorldY(0) };
    const rhoC = 2 * 6378137 * POLAR_K * unitsPerM;
    const gridUniforms = {
      uPole: { value: new THREE.Vector2(poleW.x, poleW.y) },
      uRhoC: { value: rhoC },
      uGrid: { value: 1 }
    };

    const terrainMat = new THREE.MeshStandardMaterial({
      map: colorTex, normalMap: makeSnowNormal(), normalScale: new THREE.Vector2(0.5, 0.5),
      roughness: 0.92, metalness: 0.0
    });
    let vertUniform = null, cmpUniforms = null;
    terrainMat.onBeforeCompile = function (shader) {
      shader.uniforms.uZScale = { value: vertScale };
      shader.uniforms.uVertMul = { value: vertMul };
      vertUniform = shader.uniforms.uVertMul;
      shader.uniforms.uCompareTex = { value: compareMode >= 0 ? cmpTex : colorTex };
      shader.uniforms.uCompareMix = { value: compareMode >= 0 ? blendPct / 100 : 0 };
      cmpUniforms = shader.uniforms;
      shader.uniforms.uPole = gridUniforms.uPole;
      shader.uniforms.uRhoC = gridUniforms.uRhoC;
      shader.uniforms.uGrid = gridUniforms.uGrid;
      shader.vertexShader = shader.vertexShader
        .replace("#include <common>", "#include <common>\nvarying float vElevZ;\nvarying float vSlope;\nvarying vec3 vWP;\nvarying vec3 vWN;\nuniform float uVertMul;")
        .replace("#include <beginnormal_vertex>", "#include <beginnormal_vertex>\nobjectNormal = normalize(vec3(objectNormal.xy * 2.1 * uVertMul, objectNormal.z));")
        .replace("#include <begin_vertex>", [
          "#include <begin_vertex>",
          "transformed.z *= uVertMul;",
          "vElevZ = position.z;",
          "vSlope = 1.0 - abs(normal.z);",
          "vWP = (modelMatrix * vec4(transformed, 1.0)).xyz;",
          "vWN = normalize(mat3(modelMatrix) * normal);"
        ].join("\n"));
      shader.fragmentShader = shader.fragmentShader
        .replace("#include <common>", "#include <common>\nvarying float vElevZ;\nvarying float vSlope;\nvarying vec3 vWP;\nvarying vec3 vWN;\nuniform float uZScale;\nuniform vec2 uPole;\nuniform float uRhoC;\nuniform float uGrid;\nuniform sampler2D uCompareTex;\nuniform float uCompareMix;")
        .replace("#include <emissivemap_fragment>", [
          "#include <emissivemap_fragment>",
          // 边缘冷光：冰盖轮廓与海面之间拉开一层大气感
          "vec3 vDir = normalize(cameraPosition - vWP);",
          "float rimF = pow(1.0 - clamp(dot(normalize(vWN), vDir), 0.0, 1.0), 3.0);",
          "totalEmissiveRadiance += vec3(0.30, 0.46, 0.62) * rimF * 0.6;"
        ].join("\n"))
        .replace("#include <map_fragment>", [
          "#ifdef USE_MAP",
          "vec4 texelColor = texture2D( map, vUv );",
          "texelColor = mapTexelToLinear( texelColor );",
          "vec4 cmpColor = texture2D( uCompareTex, vUv );",
          "cmpColor = mapTexelToLinear( cmpColor );",
          "diffuseColor *= mix( texelColor, cmpColor, uCompareMix );",
          "#endif",
          // 底图已含冰/岩分层与柔和晕渲，这里只做轻微提亮，保留细节
          "diffuseColor.rgb = mix(vec3(0.96, 0.975, 0.99), diffuseColor.rgb, 0.92);",
          // 陡坡压暗，加强山脊与冰崖的体积
          "diffuseColor.rgb *= 1.0 - clamp(vSlope, 0.0, 1.0) * 0.20;",
          // 经纬网：纬线每 5°、经线每 30°，线宽按屏幕像素自适应抗锯齿
          "vec2 gd = vWP.xy - uPole;",
          "float gr = max(length(gd), 1e-3);",
          "float latDeg = degrees(2.0 * atan(gr / uRhoC) - 1.5707963268);",
          "float lonDeg = degrees(atan(gd.x, gd.y));",
          "float latT = latDeg / 5.0;",
          "float lonT = lonDeg / 30.0;",
          "float latD = abs(fract(latT + 0.5) - 0.5) / max(fwidth(latT), 1e-6);",
          "float lonD = abs(fract(lonT + 0.5) - 0.5) / max(fwidth(lonT), 1e-6);",
          "float gMask = max(1.0 - smoothstep(0.2, 0.9, latD), 1.0 - smoothstep(0.2, 0.9, lonD));",
          // 极点附近经线收拢、远处像素覆盖过密，都自然淡出
          "float gFade = smoothstep(10.0, 34.0, gr) * (1.0 - smoothstep(0.2, 0.6, max(fwidth(latT), fwidth(lonT))));",
          // 冰面上用冷灰蓝、裸岩暗部转亮，保证两种底色都看得见
          "float gLum = dot(diffuseColor.rgb, vec3(0.299, 0.587, 0.114));",
          "vec3 gCol = mix(vec3(0.84, 0.93, 1.0), vec3(0.10, 0.20, 0.28), smoothstep(0.34, 0.56, gLum));",
          "diffuseColor.rgb = mix(diffuseColor.rgb, gCol, gMask * gFade * uGrid * 0.55);"
        ].join("\n"));
    };
    const terrain = new THREE.Mesh(geo, terrainMat);
    scene.add(terrain);
    setLoad(70, "构建地形网格…");
    await nextFrame();

    // ---------- 海面 ----------
    // 关键在“岸”：先由高程图生成一张岸距场（每个像素到最近陆地的距离），
    // 海面据此得到近岸浅水、由浅入深的色阶和拍岸白沫；
    // 再叠加多向涌浪的解析法线、高频风纹与月光碎金。
    // 这样不再是铺一张被拉伸到 4 万单位的 8 位径向渐变（那会在整片洋面上留下同心色带），
    // 也不会出现“海面与海岸毫无关系”的贴片感。
    const SHORE_W = 1024, SHORE_H = 1024;   // 2 的幂：WebGL1 下也能直接生成 mipmap
    const SHORE_MAX = 100;   // 岸距场量程（世界单位，1 单位约 5.4 km）
    const shoreCvs = document.createElement("canvas");
    shoreCvs.width = SHORE_W; shoreCvs.height = SHORE_H;
    const shoreCtx = shoreCvs.getContext("2d", { willReadFrequently: true });
    shoreCtx.drawImage(imgs[0], 0, 0, SHORE_W, SHORE_H);
    const shoreImg = shoreCtx.getImageData(0, 0, SHORE_W, SHORE_H);
    const shorePix = shoreImg.data;
    const shoreN = SHORE_W * SHORE_H;
    const shoreDist = new Float32Array(shoreN);
    for (let i = 0; i < shoreN; i++) {
      const k = i * 4;
      const n = (shorePix[k] * 65536 + shorePix[k + 1] * 256 + shorePix[k + 2]) / 16777215;
      shoreDist[i] = n > 0.0205 ? 0 : 1e7;   // 与地形沉海的判定阈值一致
    }
    (function chamfer() {
      // 两遍 3×3 倒角距离变换（像素为单位）
      const D1 = 1, D2 = 1.41421356;
      for (let y = 0; y < SHORE_H; y++) {
        for (let x = 0; x < SHORE_W; x++) {
          const i = y * SHORE_W + x;
          if (shoreDist[i] === 0) continue;
          let d = shoreDist[i];
          if (x > 0) d = Math.min(d, shoreDist[i - 1] + D1);
          if (y > 0) {
            d = Math.min(d, shoreDist[i - SHORE_W] + D1);
            if (x > 0) d = Math.min(d, shoreDist[i - SHORE_W - 1] + D2);
            if (x < SHORE_W - 1) d = Math.min(d, shoreDist[i - SHORE_W + 1] + D2);
          }
          shoreDist[i] = d;
        }
      }
      for (let y = SHORE_H - 1; y >= 0; y--) {
        for (let x = SHORE_W - 1; x >= 0; x--) {
          const i = y * SHORE_W + x;
          if (shoreDist[i] === 0) continue;
          let d = shoreDist[i];
          if (x < SHORE_W - 1) d = Math.min(d, shoreDist[i + 1] + D1);
          if (y < SHORE_H - 1) {
            d = Math.min(d, shoreDist[i + SHORE_W] + D1);
            if (x < SHORE_W - 1) d = Math.min(d, shoreDist[i + SHORE_W + 1] + D2);
            if (x > 0) d = Math.min(d, shoreDist[i + SHORE_W - 1] + D2);
          }
          shoreDist[i] = d;
        }
      }
      const pxToWorld = (spanX / SHORE_W) * unitsPerM;
      for (let i = 0; i < shoreN; i++) {
        const c = Math.round(Math.min(shoreDist[i] * pxToWorld / SHORE_MAX, 1) * 255);
        shorePix[i * 4] = c; shorePix[i * 4 + 1] = c; shorePix[i * 4 + 2] = c; shorePix[i * 4 + 3] = 255;
      }
      shoreCtx.putImageData(shoreImg, 0, 0);
    })();
    const shoreTex = new THREE.CanvasTexture(shoreCvs);
    shoreTex.wrapS = shoreTex.wrapT = THREE.ClampToEdgeWrapping;
    shoreTex.minFilter = THREE.LinearMipmapLinearFilter;
    shoreTex.magFilter = THREE.LinearFilter;
    shoreTex.anisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 8);

    const seaTime = { value: 0 };
    const seaMat = new THREE.MeshBasicMaterial({ color: 0xffffff, depthWrite: false, dithering: true });
    seaMat.onBeforeCompile = function (shader) {
      shader.uniforms.uTime = seaTime;
      shader.uniforms.uMoonDir = { value: moonDir };
      shader.uniforms.uShore = { value: shoreTex };
      shader.uniforms.uWorld = { value: new THREE.Vector2(worldW, worldH) };
      shader.uniforms.uShoreMax = { value: SHORE_MAX };
      shader.vertexShader = shader.vertexShader
        .replace("#include <common>", "#include <common>\nvarying vec3 vSeaWP;")
        .replace("#include <begin_vertex>", "#include <begin_vertex>\nvSeaWP = (modelMatrix * vec4(transformed, 1.0)).xyz;");
      shader.fragmentShader = shader.fragmentShader
        .replace("#include <common>", [
          "#include <common>",
          "varying vec3 vSeaWP;",
          "uniform float uTime;",
          "uniform vec3 uMoonDir;",
          "uniform sampler2D uShore;",
          "uniform vec2 uWorld;",
          "uniform float uShoreMax;",
          "float seaHash(vec2 p) { p = fract(p * vec2(127.1, 311.7)); p += dot(p, p + 34.23); return fract(p.x * p.y); }",
          "float seaNoise(vec2 p) {",
          "  vec2 i = floor(p), f = fract(p);",
          "  f = f * f * (3.0 - 2.0 * f);",
          "  return mix(mix(seaHash(i), seaHash(i + vec2(1.0, 0.0)), f.x),",
          "             mix(seaHash(i + vec2(0.0, 1.0)), seaHash(i + vec2(1.0, 1.0)), f.x), f.y);",
          "}",
          "float seaFbm(vec2 p) {",
          "  float s = 0.0, a = 0.5;",
          "  for (int i = 0; i < 2; i++) { s += a * seaNoise(p); p = p * 2.03 + 11.3; a *= 0.5; }",
          "  return s;",
          "}",
          // 单组方向涌浪：叠加一次二阶谐波，波峰更尖、波谷更平（Stokes 波的低开销近似）
          "vec3 seaWave(vec2 P, vec2 dir, float k, float spd, float amp, float sharp, float t) {",
          "  float th = dot(P, dir) * k + t * spd;",
          "  float h = amp * (cos(th) + sharp * cos(2.0 * th));",
          "  float g = -amp * (sin(th) + 2.0 * sharp * sin(2.0 * th)) * k;",
          "  return vec3(h, g * dir);",
          "}"
        ].join("\n"))
        .replace("#include <map_fragment>", [
          "#include <map_fragment>",
          "vec2 seaP = vSeaWP.xy;",
          "float seaT = uTime;",
          "vec3 seaV = normalize(cameraPosition - vSeaWP);",
          "float seaDist = length(cameraPosition - vSeaWP);",
          // 岸距场（世界单位）：影像之外的岸距按到图边的距离继续延伸，避免在边界出现方框接缝
          "vec2 seaUV = seaP / uWorld + 0.5;",
          "vec2 seaOut = max(abs(seaP) - uWorld * 0.5, vec2(0.0));",
          "float seaShore = texture2D(uShore, clamp(seaUV, 0.0, 1.0)).r * uShoreMax + length(seaOut);",
          // 距离分层：近处细节全开，远处逐级收敛成一层光滑的远端光泽，避免高频噪声闪烁
          "float seaNear = 1.0 - smoothstep(620.0, 2200.0, seaDist);",
          "float seaMid = 1.0 - smoothstep(1500.0, 5000.0, seaDist);",
          "float seaFar = smoothstep(2800.0, 7200.0, seaDist);",
          // 高频细节的可见范围更小：波长跌到几个像素时先淡出，避免掠射角下的块状摩尔纹
          "float seaDetail = 1.0 - smoothstep(200.0, 900.0, seaDist);",
          // 风场：极地东风缓慢摆动；阵风团让细纹成片强弱（cat's paw）
          "float windA = 0.62 + 0.10 * sin(seaT * 0.017);",
          "vec2 windDir = normalize(vec2(cos(windA), sin(windA)));",
          "float gustN = seaNoise(seaP * 0.0055 + vec2(seaT * 0.0035, -seaT * 0.0025));",
          "float seaGust = mix(0.70, 1.18, smoothstep(0.26, 0.76, gustN));",
          // 六组方向涌浪：低频决定大形，高频只给近处；整体振幅随阵风团轻微起伏
          "vec3 w;",
          "float wAmp = 0.94 + 0.12 * gustN;",
          "float seaH = 0.0;",
          "vec2 seaG = vec2(0.0);",
          // 相位扭曲：低频噪声把波脊弯折，打散多组正弦叠加出来的规则菱形网格
          "vec2 warpP = seaP + (vec2(seaNoise(seaP * 0.012 + vec2(1.7, 9.2)), seaNoise(seaP * 0.012 + vec2(8.3, 2.9))) - 0.5) * 96.0;",
          "w = seaWave(warpP, vec2(0.881, 0.473), 0.0235, 0.38, 1.00 * wAmp, 0.20, seaT); seaH += w.x; seaG += w.yz;",
          "w = seaWave(warpP, vec2(-0.402, 0.916), 0.0402, 0.57, 0.72 * wAmp, 0.24, seaT); seaH += w.x; seaG += w.yz;",
          "w = seaWave(warpP, vec2(0.176, -0.984), 0.0312, 0.47, 0.55 * wAmp, 0.22, seaT); seaH += w.x; seaG += w.yz;",
          "w = seaWave(warpP, vec2(0.663, -0.749), 0.0715, 0.83, 0.44 * seaMid, 0.28, seaT); seaH += w.x; seaG += w.yz;",
          "w = seaWave(warpP, vec2(-0.928, -0.373), 0.134, 1.27, 0.22 * seaDetail, 0.32, seaT); seaH += w.x; seaG += w.yz;",
          "w = seaWave(warpP, vec2(0.318, 0.948), 0.212, 1.71, 0.10 * seaDetail, 0.34, seaT); seaH += w.x; seaG += w.yz;",
          "w = seaWave(warpP, vec2(-0.652, 0.758), 0.352, 2.23, 0.050 * seaDetail, 0.36, seaT); seaH += w.x; seaG += w.yz;",
          // 风纹：顺风向拉长的噪声梯度，阵风团调制振幅；像素足迹变大时淡出，避免摩尔纹
          "vec2 windPerp = vec2(-windDir.y, windDir.x);",
          "vec2 rq = vec2(dot(seaP, windDir) * 0.075, dot(seaP, windPerp) * 0.195) + vec2(seaT * 0.055, 0.0);",
          "float r0 = seaNoise(rq);",
          "vec2 ripple = vec2(seaNoise(rq + vec2(0.5, 0.0)) - r0, seaNoise(rq + vec2(0.0, 0.5)) - r0);",
          "vec2 rq2 = rq * 2.7 + vec2(3.7, 1.9);",
          "float r1 = seaNoise(rq2);",
          "vec2 ripple2 = vec2(seaNoise(rq2 + vec2(0.5, 0.0)) - r1, seaNoise(rq2 + vec2(0.0, 0.5)) - r1);",
          "float rippleFade = seaDetail;",
          "float rippleFade2 = 1.0 - smoothstep(120.0, 600.0, seaDist);",
          "vec2 seaSlope = seaG * 2.20 + (ripple * 0.42 * rippleFade + ripple2 * 0.18 * rippleFade2) * seaGust;",
          "vec3 seaN = normalize(vec3(-seaSlope, 1.0));",
          // 水色：近岸偏青的浅水 → 深海近墨（数值按显示空间取，和天穹/雾色同一套）
          "vec3 cShal = vec3(0.100, 0.230, 0.250);",
          "vec3 cMid = vec3(0.042, 0.102, 0.165);",
          "vec3 cDeep = vec3(0.022, 0.050, 0.090);",
          "float seaDep = smoothstep(5.0, 90.0, seaShore);",
          "vec3 seaBody = mix(cShal, cMid, smoothstep(0.0, 0.30, seaDep));",
          "seaBody = mix(seaBody, cDeep, smoothstep(0.30, 1.0, seaDep));",
          // 大尺度洋流色块 + 涌浪明暗
          "float seaCur = seaFbm(seaP * 0.0085 + windDir * (seaT * 0.0025));",
          "seaBody *= 0.86 + seaCur * 0.34;",
          "seaBody *= 1.0 + seaH * 0.05;",
          // 逆光浪峰：光在浪背后时透出一点冷光，浪脊不再是一条死线
          "float seaBack = pow(clamp(dot(-seaV, uMoonDir), 0.0, 1.0), 3.0);",
          "seaBody += vec3(0.020, 0.062, 0.078) * smoothstep(0.15, 0.95, seaH) * seaBack;",
          // 天空反射：与天穹同一套地平线渐变（地平线即雾色 #102436），加一条地平线亮带与月晕
          "vec3 seaR = reflect(-seaV, seaN);",
          "float seaEl = clamp(seaR.z, 0.0, 1.0);",
          "vec3 seaSky = mix(vec3(0.060, 0.135, 0.205), vec3(0.038, 0.095, 0.150), smoothstep(0.0, 0.10, seaEl));",
          "seaSky = mix(seaSky, vec3(0.018, 0.048, 0.082), smoothstep(0.10, 0.34, seaEl));",
          "seaSky = mix(seaSky, vec3(0.010, 0.022, 0.038), smoothstep(0.34, 0.85, seaEl));",
          "seaSky += vec3(0.030, 0.055, 0.078) * exp(-seaEl * 8.0);",
          "float seaMoonR = max(dot(seaR, uMoonDir), 0.0);",
          "seaSky += vec3(0.24, 0.32, 0.42) * pow(seaMoonR, 18.0) * 0.80;",
          // 菲涅尔：掠射看天、垂直看水
          "float seaNdV = clamp(dot(seaN, seaV), 0.0, 1.0);",
          "float seaF = 0.02 + 0.98 * pow(1.0 - seaNdV, 5.0);",
          "vec3 seaCol = mix(seaBody, seaSky, seaF * 0.92);",
          // 月路：宽晕铺路 + 碎金；近处锐利、远处展宽，碎金用风纹噪声撒开
          "vec3 seaHv = normalize(seaV + uMoonDir);",
          "float seaNH = max(dot(seaN, seaHv), 0.0);",
          "float seaSheen = pow(seaNH, 26.0);",
          "float seaGlint = pow(seaNH, mix(70.0, 640.0, seaNear));",
          "float seaSpark = smoothstep(0.52, 0.96, r0) * (0.35 + 0.65 * seaGust);",
          "seaCol += vec3(0.26, 0.34, 0.45) * seaSheen * 0.30 * (1.0 - seaFar * 0.55);",
          "seaCol += vec3(0.76, 0.85, 0.99) * seaGlint * (0.40 + 1.10 * seaSpark) * (1.0 - seaFar * 0.60);",
          // 开阔洋面的白浪：浪脊够陡时才翻白，再被噪声打碎
          "float capTex = seaFbm(seaP * 0.30 + windDir * (seaT * 0.05) + vec2(3.1, 7.7));",
          "float cap = smoothstep(0.36, 0.62, length(seaSlope) * (0.60 + 0.55 * seaGust) + (capTex - 0.5) * 0.14);",
          "cap *= smoothstep(0.40, 0.72, gustN) * (0.30 + 0.70 * smoothstep(0.45, 0.80, capTex)) * (1.0 - seaFar) * 0.6;",
          // 拍岸浪花：噪声扰动岸线 + 缓慢潮涌脉冲，贴岸一圈白沫
          "float seaFoamN = seaFbm(seaP * 0.26 + windDir * (seaT * 0.05));",
          "float seaSurf = 1.0 - smoothstep(0.35, 3.0, seaShore + (seaFoamN - 0.5) * 3.8);",
          "float seaPulse = 0.55 + 0.45 * sin(seaT * 0.5 + seaShore * 0.5);",
          "seaSurf *= seaPulse * mix(0.68, smoothstep(0.18, 0.80, seaNoise(seaP * 1.15 + vec2(seaT * 0.09, 0.0))), seaNear);",
          "vec3 seaFoamCol = vec3(0.66, 0.75, 0.83);",
          "seaCol = mix(seaCol, seaFoamCol, clamp(seaSurf * 0.92 + cap, 0.0, 0.92));",
          "diffuseColor.rgb = seaCol;"
        ].join("\n"));
    };
    const sea = new THREE.Mesh(new THREE.PlaneGeometry(worldW * 40, worldH * 40), seaMat);
    sea.position.z = -0.6;
    // 海面不写深度、且排在地形之后绘制：海面与光晕/投影之间不再有深度冲突
    sea.renderOrder = 1;
    scene.add(sea);

    // 大陆外围的冷色环境光晕，让冰盖从海面上“浮”起来
    const glowCvs = document.createElement("canvas");
    glowCvs.width = glowCvs.height = 512;
    const gg = glowCvs.getContext("2d");
    const grg = gg.createRadialGradient(256, 256, 40, 256, 256, 256);
    // 压淡光晕：近岸浅水与浪花的层次才是主体，光晕只做远处的一层空气感
    grg.addColorStop(0, "rgba(96,142,178,0.30)");
    grg.addColorStop(0.42, "rgba(62,104,140,0.15)");
    grg.addColorStop(0.78, "rgba(30,58,82,0.05)");
    grg.addColorStop(1, "rgba(0,0,0,0)");
    gg.fillStyle = grg; gg.fillRect(0, 0, 512, 512);
    const glowTex = new THREE.CanvasTexture(glowCvs);
    glowTex.colorSpace = THREE.SRGBColorSpace;
    const glow = new THREE.Mesh(
      new THREE.PlaneGeometry(worldW * 1.85, worldH * 1.85),
      new THREE.MeshBasicMaterial({ map: glowTex, transparent: true, blending: THREE.AdditiveBlending,
                                    depthWrite: false, fog: false,
                                    polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -20 })
    );
    glow.position.z = -0.3;
    glow.renderOrder = -2;
    scene.add(glow);

    // 冰盖在海面上的柔和投影：用高程图裁出陆地轮廓，再模糊成软阴影
    const maskCvs = document.createElement("canvas");
    maskCvs.width = maskCvs.height = 512;
    const mk = maskCvs.getContext("2d");
    mk.drawImage(imgs[0], 0, 0, 512, 512);
    const mkData = mk.getImageData(0, 0, 512, 512);
    const md = mkData.data;
    for (let i = 0; i < md.length; i += 4) {
      const n = (md[i] * 65536 + md[i + 1] * 256 + md[i + 2]) / 16777215;
      md[i] = 3; md[i + 1] = 16; md[i + 2] = 25;
      md[i + 3] = n > 0.0205 ? 255 : 0;   // 0 m 以上算陆地
    }
    mk.putImageData(mkData, 0, 0);
    const shCvs = document.createElement("canvas");
    shCvs.width = shCvs.height = 512;
    const sc = shCvs.getContext("2d");
    sc.filter = "blur(18px)";
    sc.drawImage(maskCvs, 0, 0);
    // 四边淡出到 0：贴图边界不会在海面上露出方形轮廓；整体压淡，只留一层贴地暗影
    const shData = sc.getImageData(0, 0, 512, 512);
    const sd = shData.data;
    for (let y = 0; y < 512; y++) {
      for (let x = 0; x < 512; x++) {
        const e = Math.min(x, y, 511 - x, 511 - y) / 60;
        const k = e >= 1 ? 1 : e * e * (3 - 2 * e);
        sd[(y * 512 + x) * 4 + 3] = sd[(y * 512 + x) * 4 + 3] * k * 0.62;
      }
    }
    sc.putImageData(shData, 0, 0);
    const shTex = new THREE.CanvasTexture(shCvs);
    const shMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(worldW * 1.03, worldH * 1.03),
      new THREE.MeshBasicMaterial({ map: shTex, transparent: true, depthWrite: false, fog: false })
    );
    shMesh.position.set(26, 20, -0.4);
    shMesh.renderOrder = -1;
    scene.add(shMesh);

    // ---------- 海冰：沿岸浮冰带 ----------
    // 沿每个方向扫出真实岸线半径，在岸外撒一圈碎冰；整片冰区随极地环流小幅漂移
    const ICE_R = 900, ICE_S = 2048;
    const iceCvs = document.createElement("canvas");
    iceCvs.width = iceCvs.height = ICE_S;
    (function buildSeaIce() {
      const g = iceCvs.getContext("2d");
      const px = ICE_S / (ICE_R * 2);
      const cx = ICE_S / 2, cy = ICE_S / 2;
      const N = 720;
      let seed = 80231;
      const rnd = function () { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
      // 各方向的岸线半径（世界单位）：只在影像边界内取最外侧陆地
      const coast = new Float32Array(N);
      for (let i = 0; i < N; i++) {
        const a = i / N * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a);
        let last = 0;
        for (let r = 300; r <= 780; r += 1.5) {
          const wx = poleW.x + ca * r, wy = poleW.y + sa * r;
          if (Math.abs(wx) > 494 || Math.abs(wy) > 530) break;
          if (elevSample(wx, wy) > 6) last = r;
        }
        coast[i] = last || 345;
      }
      // 五度滑动平均：岸线不会出现逐度的锯齿
      const cs = new Float32Array(N);
      for (let i = 0; i < N; i++) {
        let s = 0;
        for (let k = -2; k <= 2; k++) s += coast[(i + k + N) % N];
        cs[i] = s / 5;
      }
      // 冰区宽度：低频起伏做出被风与洋流拖出的舌状冰缘
      const band = new Float32Array(N);
      for (let i = 0; i < N; i++) {
        const a = i / N * Math.PI * 2;
        band[i] = Math.max(9, 26 + 13 * Math.sin(a * 3 + 1.7) + 8 * Math.sin(a * 7 + 0.4) + 5 * Math.sin(a * 13 + 2.1));
      }
      const ang = function (i) { return i / N * Math.PI * 2; };
      // 连续冰区：内外缘都带起伏，先糊一层半透明的整体
      g.save();
      g.filter = "blur(12px)";
      g.beginPath();
      for (let i = 0; i <= N; i++) {
        const k = i % N, a = ang(k), r = (cs[k] + 4 + band[k]) * px;
        const x = cx + Math.cos(a) * r, y = cy - Math.sin(a) * r;
        if (i) g.lineTo(x, y); else g.moveTo(x, y);
      }
      for (let i = N; i >= 0; i--) {
        const k = i % N, a = ang(k), r = (cs[k] + 3.2) * px;
        g.lineTo(cx + Math.cos(a) * r, cy - Math.sin(a) * r);
      }
      g.closePath();
      // 整体冰区压淡：只做一层底色，层次交给下面的浮冰块
      g.fillStyle = "rgba(168, 199, 224, 0.16)";
      g.fill();
      g.restore();
      // 大一点的浮冰块：旋转椭圆，近岸内侧更密，冰缘不至于像一圈均匀的粉末
      for (let n = 0; n < 300; n++) {
        const a = rnd() * Math.PI * 2;
        const k = Math.min(N - 1, Math.floor(a / (Math.PI * 2) * N));
        const u = Math.pow(rnd(), 1.35);
        const r = cs[k] + 3.4 + u * band[k] * 0.85 + (rnd() - 0.5) * 1.6;
        const x = cx + Math.cos(a) * r * px, y = cy - Math.sin(a) * r * px;
        const rx = 2.0 + rnd() * 4.4, ry = rx * (0.42 + rnd() * 0.42);
        g.save();
        g.translate(x, y);
        g.rotate(rnd() * Math.PI);
        g.beginPath();
        g.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
        g.fillStyle = "rgba(228, 241, 250," + (0.26 + rnd() * 0.30).toFixed(3) + ")";
        g.fill();
        g.restore();
      }
      // 碎冰：近岸密、外缘疏，块度也随离岸距离变小
      for (let n = 0; n < 15000; n++) {
        const a = rnd() * Math.PI * 2;
        const k = Math.min(N - 1, Math.floor(a / (Math.PI * 2) * N));
        const u = Math.pow(rnd(), 1.6);
        const r = cs[k] + 3 + u * band[k] + (rnd() - 0.5) * 2.5;
        const x = cx + Math.cos(a) * r * px, y = cy - Math.sin(a) * r * px;
        const rad = (0.6 + rnd() * 2.0) * (1.25 - u * 0.6);
        const al = (0.22 + rnd() * 0.42) * (1.0 - u * 0.45);
        g.beginPath();
        g.arc(x, y, rad, 0, Math.PI * 2);
        g.fillStyle = "rgba(214, 232, 246," + al.toFixed(3) + ")";
        g.fill();
      }
      // 外缘融进海面，不出现圆盘状的硬边
      g.globalCompositeOperation = "destination-in";
      const fade = g.createRadialGradient(cx, cy, ICE_R * 0.80 * px, cx, cy, ICE_R * 0.99 * px);
      fade.addColorStop(0, "rgba(0,0,0,1)");
      fade.addColorStop(1, "rgba(0,0,0,0)");
      g.fillStyle = fade;
      g.fillRect(0, 0, ICE_S, ICE_S);
      g.globalCompositeOperation = "source-over";
    })();
    const iceTex = new THREE.CanvasTexture(iceCvs);
    iceTex.colorSpace = THREE.SRGBColorSpace;
    iceTex.anisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 8);
    const ice = new THREE.Mesh(
      new THREE.PlaneGeometry(ICE_R * 2, ICE_R * 2),
      new THREE.MeshBasicMaterial({ map: iceTex, transparent: true, depthWrite: false, opacity: 0.92 })
    );
    // 略低于冰面高度：大陆与冰架会把它挡住，只在海面上露出来
    ice.position.set(poleW.x, poleW.y, -0.5);
    ice.renderOrder = 2;
    scene.add(ice);
    setLoad(80, "生成海冰与岸线…");
    await nextFrame();

    // ---------- 科考站：低模站房群，直接坐落在冰面上 ----------
    const stationGroup = new THREE.Group();
    // 站房脚下的接触阴影（柔和径向渐变），让建筑“压”在雪面上而不是浮着
    const stShadowTex = (function () {
      const S = 64, c = document.createElement("canvas");
      c.width = c.height = S;
      const g = c.getContext("2d");
      const rg = g.createRadialGradient(32, 32, 1, 32, 32, 31);
      rg.addColorStop(0, "rgba(8,17,26,0.52)");
      rg.addColorStop(0.46, "rgba(8,17,26,0.24)");
      rg.addColorStop(1, "rgba(8,17,26,0)");
      g.fillStyle = rg; g.fillRect(0, 0, S, S);
      return new THREE.CanvasTexture(c);
    })();
    const stShadowMat = new THREE.MeshBasicMaterial({
      map: stShadowTex, transparent: true, depthWrite: false, fog: false,
      polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4
    });
    const stShadowGeo = new THREE.PlaneGeometry(1, 1);

    // ---------- 各国国旗图集 ----------
    // 31 个国家的国旗用纯几何图形画进一张 1024×512 的画布（8×8 格、每格 128×64）。
    // 站房材质统一挂这张贴图：建筑本体的 UV 全部钉在留白格上，旗面各取自己的格子，
    // 因此几何合并后站房依旧只有一次绘制，旗子还能跟着站房一起做远近缩放。
    const FLAG_ATLAS = (function () {
      const CW = 128, CH = 64, COLS = 8, ROWS = 8, PAD = 3;
      const W = CW, H = CH;
      const cvs = document.createElement("canvas");
      cvs.width = COLS * CW; cvs.height = ROWS * CH;
      const g = cvs.getContext("2d");
      g.fillStyle = "#ffffff";
      g.fillRect(0, 0, cvs.width, cvs.height);

      // 绘图工具（坐标按 128×64 的格内像素计）
      function fill(c) { g.fillStyle = c; g.fillRect(0, 0, W, H); }
      function hb(arr) {
        const n = arr.length;
        for (let i = 0; i < n; i++) { g.fillStyle = arr[i]; g.fillRect(0, i * H / n - 0.5, W, H / n + 1); }
      }
      function hbw(arr) {
        let y = 0;
        arr.forEach(function (e) { g.fillStyle = e[0]; g.fillRect(0, y - 0.5, W, e[1] * H + 1); y += e[1] * H; });
      }
      function vb(arr) {
        const n = arr.length;
        for (let i = 0; i < n; i++) { g.fillStyle = arr[i]; g.fillRect(i * W / n - 0.5, 0, W / n + 1, H); }
      }
      function bar(x, y, w, h, c) { g.fillStyle = c; g.fillRect(x, y, w, h); }
      function disc(x, y, r, c) { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); }
      function star(x, y, r, c) {
        g.fillStyle = c; g.beginPath();
        for (let i = 0; i < 10; i++) {
          const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.42 : r;
          if (i) g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr);
          else g.moveTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr);
        }
        g.closePath(); g.fill();
      }
      // 北欧十字：竖带在 34% 处，横带居中
      function nordic(bg, c1, c2) {
        fill(bg);
        const bw = H * 0.21, vx = W * 0.34, hy = H * 0.5;
        bar(vx - bw / 2, 0, bw, H, c1); bar(0, hy - bw / 2, W, bw, c1);
        if (c2) {
          const b2 = bw * 0.46;
          bar(vx - b2 / 2, 0, b2, H, c2); bar(0, hy - b2 / 2, W, b2, c2);
        }
      }
      // 米字旗（英国，澳、新两国旗角也用）
      function jack(x, y, w, h) {
        g.save();
        g.beginPath(); g.rect(x, y, w, h); g.clip();
        g.fillStyle = "#012169"; g.fillRect(x, y, w, h);
        const line = function (c, lw, diagOn) {
          g.strokeStyle = c; g.lineWidth = lw;
          g.beginPath();
          if (diagOn) {
            g.moveTo(x, y); g.lineTo(x + w, y + h);
            g.moveTo(x + w, y); g.lineTo(x, y + h);
          } else {
            g.moveTo(x + w / 2, y); g.lineTo(x + w / 2, y + h);
            g.moveTo(x, y + h / 2); g.lineTo(x + w, y + h / 2);
          }
          g.stroke();
        };
        line("#ffffff", h * 0.30, true);
        line("#c8102e", h * 0.16, true);
        line("#ffffff", h * 0.34, false);
        line("#c8102e", h * 0.20, false);
        g.restore();
      }

      const P = {
        "Argentina": function () {
          hb(["#74acdf", "#ffffff", "#74acdf"]);
          disc(W / 2, H / 2, 7, "#f6b40e");
        },
        "Australia": function () {
          fill("#012169");
          jack(0, 0, W * 0.5, H * 0.5);
          star(W * 0.25, H * 0.80, 6, "#ffffff");
          star(W * 0.62, H * 0.24, 4, "#ffffff");
          star(W * 0.76, H * 0.40, 3.2, "#ffffff");
          star(W * 0.82, H * 0.66, 4, "#ffffff");
          star(W * 0.64, H * 0.80, 3.2, "#ffffff");
        },
        "Belgium": function () { vb(["#000000", "#fdda24", "#ef3340"]); },
        "Brazil": function () {
          fill("#009739");
          g.fillStyle = "#fedd00";
          g.beginPath();
          g.moveTo(W / 2, H * 0.10); g.lineTo(W * 0.92, H * 0.5);
          g.lineTo(W / 2, H * 0.90); g.lineTo(W * 0.08, H * 0.5);
          g.closePath(); g.fill();
          disc(W / 2, H / 2, 10, "#012169");
          g.strokeStyle = "#ffffff"; g.lineWidth = 2;
          g.beginPath(); g.arc(W / 2, H / 2, 10, Math.PI * 0.15, Math.PI * 0.85); g.stroke();
        },
        "Bulgaria": function () { hb(["#ffffff", "#00966e", "#d62612"]); },
        "Chile": function () {
          bar(0, 0, W, H / 2, "#ffffff");
          bar(0, H / 2, W, H / 2, "#d52b1e");
          bar(0, 0, W / 3, H / 2, "#0039a6");
          star(W / 6, H / 4, 8, "#ffffff");
        },
        "China": function () {
          fill("#de2910");
          star(W * 0.16, H * 0.28, 11, "#ffde00");
          star(W * 0.32, H * 0.10, 4, "#ffde00");
          star(W * 0.40, H * 0.24, 4, "#ffde00");
          star(W * 0.40, H * 0.44, 4, "#ffde00");
          star(W * 0.32, H * 0.60, 4, "#ffde00");
        },
        "Czech Republic": function () {
          bar(0, 0, W, H / 2, "#ffffff");
          bar(0, H / 2, W, H / 2, "#d7141a");
          g.fillStyle = "#11457e";
          g.beginPath(); g.moveTo(0, 0); g.lineTo(W * 0.5, H / 2); g.lineTo(0, H); g.closePath(); g.fill();
        },
        "Ecuador": function () {
          hbw([["#ffdd00", 0.5], ["#034ea2", 0.25], ["#ed1c24", 0.25]]);
          disc(W / 2, H / 2, 9, "#d8b25a");
        },
        "Finland": function () { nordic("#ffffff", "#002f6c"); },
        "France": function () { vb(["#0055a4", "#ffffff", "#ef4135"]); },
        "Germany": function () { hb(["#000000", "#dd0000", "#ffce00"]); },
        "India": function () {
          hb(["#ff9933", "#ffffff", "#138808"]);
          g.strokeStyle = "#000080"; g.lineWidth = 2;
          g.beginPath(); g.arc(W / 2, H / 2, 9, 0, Math.PI * 2); g.stroke();
          disc(W / 2, H / 2, 2.2, "#000080");
        },
        "Italy": function () { vb(["#009246", "#ffffff", "#ce2b37"]); },
        "Japan": function () { fill("#ffffff"); disc(W / 2, H / 2, 15, "#bc002d"); },
        "Netherlands": function () { hb(["#ae1c28", "#ffffff", "#21468b"]); },
        "New Zealand": function () {
          fill("#012169");
          jack(0, 0, W * 0.5, H * 0.5);
          [[0.68, 0.22, 4.4], [0.84, 0.40, 4.4], [0.66, 0.62, 4.4], [0.82, 0.80, 4.4]].forEach(function (p) {
            star(W * p[0], H * p[1], p[2] + 1.6, "#ffffff");
            star(W * p[0], H * p[1], p[2], "#c8102e");
          });
        },
        "Norway": function () { nordic("#ba0c2f", "#ffffff", "#00205b"); },
        "Peru": function () { vb(["#d91023", "#ffffff", "#d91023"]); },
        "Poland": function () { hb(["#ffffff", "#dc143c"]); },
        "Republic of Belarus": function () {
          bar(0, 0, W, H * 0.68, "#c8313e");
          bar(0, H * 0.68, W, H * 0.32, "#4aa657");
          bar(0, 0, W * 0.11, H, "#ffffff");
          g.fillStyle = "#c8313e";
          for (let i = 0; i < 5; i++) {
            const y = i * H / 5;
            g.beginPath();
            g.moveTo(W * 0.055, y + 1); g.lineTo(W * 0.10, y + H / 10);
            g.lineTo(W * 0.055, y + H / 5 - 1); g.lineTo(W * 0.01, y + H / 10);
            g.closePath(); g.fill();
          }
        },
        "Republic of Korea": function () {
          fill("#ffffff");
          g.fillStyle = "#cd2e3a";
          g.beginPath(); g.arc(W / 2, H / 2, 14, Math.PI, Math.PI * 2); g.fill();
          g.fillStyle = "#0047a0";
          g.beginPath(); g.arc(W / 2, H / 2, 14, 0, Math.PI); g.fill();
          g.fillStyle = "#000000";
          [[W * 0.16, H * 0.16], [W * 0.16, H * 0.68], [W * 0.78, H * 0.16], [W * 0.78, H * 0.68]].forEach(function (p) {
            for (let i = 0; i < 3; i++) g.fillRect(p[0], p[1] + i * 5, 16, 3);
          });
        },
        "Russia": function () { hb(["#ffffff", "#0039a6", "#d52b1e"]); },
        "South Africa": function () {
          bar(0, 0, W, H / 2, "#e03c31");
          bar(0, H / 2, W, H / 2, "#001489");
          bar(0, H / 2 - 8, W, 16, "#007749");
          g.fillStyle = "#ffb612";
          g.beginPath(); g.moveTo(0, 0); g.lineTo(W * 0.46, H / 2); g.lineTo(0, H); g.closePath(); g.fill();
          g.fillStyle = "#000000";
          g.beginPath(); g.moveTo(0, 7); g.lineTo(W * 0.38, H / 2); g.lineTo(0, H - 7); g.closePath(); g.fill();
        },
        "Spain": function () {
          hbw([["#aa151b", 0.25], ["#f1bf00", 0.5], ["#aa151b", 0.25]]);
          disc(W * 0.28, H / 2, 6, "#ad1519");
        },
        "Sweden": function () { nordic("#006aa7", "#fecc00"); },
        "Türkiye": function () {
          fill("#e30a17");
          disc(W * 0.42, H / 2, 15, "#ffffff");
          disc(W * 0.46, H / 2, 12, "#e30a17");
          star(W * 0.64, H / 2, 7, "#ffffff");
        },
        "Ukraine": function () { hb(["#005bbb", "#ffd500"]); },
        "United Kingdom": function () { jack(0, 0, W, H); },
        "United States": function () {
          for (let i = 0; i < 13; i++) bar(0, i * H / 13, W, H / 13 + 1, i % 2 ? "#ffffff" : "#b22234");
          bar(0, 0, W * 0.42, H * 7 / 13, "#3c3b6e");
          for (let r = 0; r < 5; r++) {
            for (let c = 0; c < 6; c++) disc(6 + c * 8, 4.5 + r * 8, 2.4, "#ffffff");
          }
        },
        "Uruguay": function () {
          for (let i = 0; i < 9; i++) bar(0, i * H / 9, W, H / 9 + 1, i % 2 ? "#7b9cd6" : "#ffffff");
          bar(0, 0, W * 0.38, H * 4 / 9, "#ffffff");
          disc(W * 0.19, H * 2 / 9, 7, "#fcd116");
        }
      };

      const NAMES = Object.keys(P);
      const cells = {};
      NAMES.forEach(function (name, i) {
        const col = i % COLS, row = Math.floor(i / COLS);
        const x0 = col * CW, y0 = row * CH;
        // 画两遍：先铺满整格（让边缘颜色外扩，mipmap 采样不会串到邻格），再画进内缩的安全区
        [1, 0].forEach(function (inner) {
          g.save();
          g.beginPath(); g.rect(x0, y0, CW, CH); g.clip();
          if (inner) {
            g.translate(x0 + PAD, y0 + PAD);
            g.scale((CW - 2 * PAD) / CW, (CH - 2 * PAD) / CH);
          } else {
            g.translate(x0, y0);
          }
          P[name]();
          g.restore();
        });
        cells[name] = {
          u0: (x0 + PAD) / (COLS * CW), u1: (x0 + CW - PAD) / (COLS * CW),
          vb: 1 - (y0 + CH - PAD) / (ROWS * CH), vt: 1 - (y0 + PAD) / (ROWS * CH)
        };
      });

      const whiteCol = NAMES.length % COLS, whiteRow = Math.floor(NAMES.length / COLS);
      const tex = new THREE.CanvasTexture(cvs);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 4;
      // 国旗在屏幕上只有几个像素，开 mipmap 会把相邻国家的色块混进来（旗面发脏、串色），
      // 因此这张图集只用线性过滤、不做 mipmap
      tex.generateMipmaps = false;
      tex.minFilter = THREE.LinearFilter;

      return {
        texture: tex,
        cell: function (name) { return cells[name]; },
        whiteU: (whiteCol + 0.5) / COLS,
        whiteV: 1 - (whiteRow + 0.5) / ROWS
      };
    })();

    // 把若干部件烘焙成一个整体几何（底面 z=0），带顶点色，一次绘制完成
    function mergeParts(parts) {
      let total = 0;
      const list = parts.map(function (p) {
        const g = p.geo.index ? p.geo.toNonIndexed() : p.geo;
        g.applyMatrix4(p.m);
        total += g.attributes.position.count;
        return { g: g, c: p.color, uv: p.uv };
      });
      const pos = new Float32Array(total * 3), nrm = new Float32Array(total * 3), col = new Float32Array(total * 3);
      const uv = new Float32Array(total * 2);
      const c = new THREE.Color();
      let o = 0;
      list.forEach(function (b) {
        const n = b.g.attributes.position.count;
        pos.set(b.g.attributes.position.array, o * 3);
        nrm.set(b.g.attributes.normal.array, o * 3);
        c.set(b.c).convertSRGBToLinear();
        if (b.uv && b.g.attributes.uv) {
          uv.set(b.g.attributes.uv.array, o * 2);
        } else {
          // 非旗面部件把 UV 钉在留白格上，贴图乘出来仍是原来的顶点色
          for (let i = 0; i < n; i++) {
            uv[(o + i) * 2] = FLAG_ATLAS.whiteU;
            uv[(o + i) * 2 + 1] = FLAG_ATLAS.whiteV;
          }
        }
        for (let i = 0; i < n; i++) {
          col[(o + i) * 3] = c.r; col[(o + i) * 3 + 1] = c.g; col[(o + i) * 3 + 2] = c.b;
        }
        o += n;
        b.g.dispose();
      });
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      g.setAttribute("normal", new THREE.BufferAttribute(nrm, 3));
      g.setAttribute("color", new THREE.BufferAttribute(col, 3));
      g.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
      return g;
    }

    // 站房：主舱（国家色屋顶）+ 转角副舱 + 门斗 + 窗带 + 桅杆 + 贴地雪坝
    // 常年站再加油罐与半球雷达罩；底部靠雪坝“埋”进雪面，远处看是压在雪上的建筑群
    function buildStationGeo(s) {
      const u = stUnit(s);
      const yaw = hashStr(s.name) * Math.PI * 2;
      const ca = Math.cos(yaw), sa = Math.sin(yaw);
      const px = -sa, py = ca;                     // 主舱的垂直方向
      const parts = [];
      const box = function (sx, sy, sz, tx, ty, tz, color, rot) {
        const m = new THREE.Matrix4();
        if (rot) m.makeRotationZ(rot);
        m.setPosition(tx, ty, tz + sz / 2);
        parts.push({ geo: new THREE.BoxGeometry(sx, sy, sz), m: m, color: color });
      };
      // 圆柱轴对齐 Z（桅杆、油罐）
      const cyl = function (r, h, seg, tx, ty, tz, color) {
        const m = new THREE.Matrix4();
        m.makeRotationX(Math.PI / 2);
        m.setPosition(tx, ty, tz + h / 2);
        parts.push({ geo: new THREE.CylinderGeometry(r, r, h, seg), m: m, color: color });
      };
      const L = u * 0.96, Wd = u * 0.38, H = u * 0.27;
      // 贴地雪坝：比舱体稍大一圈、向下多埋一截，把坡面缝隙与基座一起盖住
      box(L * 1.08, Wd * 1.14, u * 0.17, 0, 0, -u * 0.11, "#f2f7fc", yaw);
      // 主舱（下部埋进雪坝）与出檐屋顶
      box(L, Wd, H, 0, 0, u * 0.02, "#e9eff5", yaw);
      box(L * 1.05, Wd * 1.07, u * 0.05, 0, 0, u * 0.02 + H, s.color, yaw);
      // 转角副舱（错位半个身位，避免像两块砖）
      const ax = ca * L * 0.66 - px * Wd * 0.55, ay = sa * L * 0.66 - py * Wd * 0.55;
      box(u * 0.44, u * 0.3, u * 0.22, ax, ay, u * 0.0, "#e2eaf1", yaw + 0.45);
      box(u * 0.48, u * 0.33, u * 0.045, ax, ay, u * 0.22, s.color, yaw + 0.45);
      // 门斗：舱端突出的小体量 + 深色门洞
      const ex = -ca * L * 0.52, ey = -sa * L * 0.52;
      box(u * 0.17, u * 0.24, u * 0.2, ex, ey, u * 0.0, "#dfe8ef", yaw);
      box(u * 0.012, u * 0.1, u * 0.13, ex + px * u * 0.12, ey + py * u * 0.12, u * 0.01, "#2c3d48", yaw);
      // 两侧窗带
      for (let sd = -1; sd <= 1; sd += 2) {
        for (let i = -1; i <= 1; i++) {
          box(u * 0.075, u * 0.011, u * 0.045,
              ca * i * u * 0.25 + px * sd * (Wd * 0.5 - 0.004),
              sa * i * u * 0.25 + py * sd * (Wd * 0.5 - 0.004),
              u * 0.145, "#2f4350", yaw);
        }
      }
      // 旗杆与横担
      cyl(u * 0.014, u * 0.92, 6, ex, ey, u * 0.02, "#5a6672");
      box(u * 0.10, u * 0.011, u * 0.011, ex, ey, u * 0.02 + u * 0.90, "#5a6672", yaw);
      // 国旗：两块正交旗面挂在杆顶，任何方位角都能看到旗色
      const cell = FLAG_ATLAS.cell(s.country);
      if (cell) {
        const fw = u * 0.46, fh = u * 0.25;
        const zTop = u * 0.88, zBot = zTop - fh;
        [yaw, yaw + Math.PI / 2].forEach(function (ang) {
          const geo = new THREE.PlaneGeometry(fw, fh, 1, 1);
          const auv = geo.attributes.uv;
          for (let i = 0; i < auv.count; i++) {
            auv.setXY(i,
              cell.u0 + auv.getX(i) * (cell.u1 - cell.u0),
              cell.vb + auv.getY(i) * (cell.vt - cell.vb));
          }
          // PlaneGeometry 在 XY 面：先绕 X 立起来，再绕 Z 转到站房朝向
          const m = new THREE.Matrix4()
            .makeRotationZ(ang)
            .multiply(new THREE.Matrix4().makeRotationX(Math.PI / 2));
          m.setPosition(ex + Math.cos(ang) * fw * 0.5, ey + Math.sin(ang) * fw * 0.5, (zTop + zBot) / 2);
          parts.push({ geo: geo, m: m, color: "#ffffff", uv: true });
        });
      }
      if (s.season === "Year-Round") {
        // 油罐两只 + 半球雷达罩
        cyl(u * 0.07, u * 0.16, 10, ca * L * 0.3 + px * u * 0.34, sa * L * 0.3 + py * u * 0.34, u * 0.0, "#cfd9e2");
        cyl(u * 0.07, u * 0.16, 10, ca * L * 0.44 + px * u * 0.34, sa * L * 0.44 + py * u * 0.34, u * 0.0, "#c6d2dc");
        const dm = new THREE.Matrix4();
        dm.makeRotationX(Math.PI / 2).setPosition(ca * L * 0.16 + px * u * 0.3, sa * L * 0.16 + py * u * 0.3, u * 0.02);
        parts.push({ geo: new THREE.SphereGeometry(u * 0.09, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2), m: dm, color: "#f4f8fc" });
      }
      return mergeParts(parts);
    }

    // 站址在半岛、罗斯岛一带挨得很近，先做一次二维松弛把彼此推开，避免房子叠在一起
    const stPos = STATIONS.map(function (s) {
      return { x: toWorldX(s.x), y: toWorldY(s.y) };
    });
    (function relaxStations() {
      const MIN = 5.4;
      const su = STATIONS.map(stUnit);
      for (let it = 0; it < 90; it++) {
        let moved = 0;
        for (let i = 0; i < stPos.length; i++) {
          for (let j = i + 1; j < stPos.length; j++) {
            let dx = stPos[j].x - stPos[i].x, dy = stPos[j].y - stPos[i].y;
            let d = Math.hypot(dx, dy);
            if (d < 1e-4) { dx = 0.013 * (i + 1); dy = 0.017 * (j + 1); d = Math.hypot(dx, dy); }
            const need = Math.max(MIN, 0.8 * (su[i] + su[j]));
            if (d < need) {
              const push = (need - d) * 0.5, ux = dx / d, uy = dy / d;
              stPos[i].x -= ux * push; stPos[i].y -= uy * push;
              stPos[j].x += ux * push; stPos[j].y += uy * push;
              moved++;
            }
          }
        }
        if (!moved) break;
      }
    })();

    STATIONS.forEach(function (s, si) {
      const wx = stPos[si].x, wy = stPos[si].y;
      const u = stUnit(s);
      // 基座取站址一圈里的最低点再略向下埋：宁可让雪坝吃进雪面，也不要整栋悬空
      let zMin = Infinity, zCenter = 0;
      const probe = [[0, 0], [-1, -1], [1, -1], [-1, 1], [1, 1]];
      probe.forEach(function (o, pi) {
        const zz = elevSample(wx + o[0] * u * 0.34, wy + o[1] * u * 0.34);
        if (zz < zMin) zMin = zz;
        if (pi === 0) zCenter = zz;
      });
      const baseZ = (zMin > 0 ? zMin * vertScale : -0.5) - u * 0.03;
      const mat = new THREE.MeshStandardMaterial({
        vertexColors: true, roughness: 0.66, metalness: 0.1,
        map: FLAG_ATLAS.texture,
        emissive: new THREE.Color(s.color).convertSRGBToLinear(), emissiveIntensity: 0
      });
      const mesh = new THREE.Mesh(buildStationGeo(s), mat);
      mesh.position.set(wx, wy, baseZ);
      mesh.userData.station = s;
      mesh.userData.unit = u;
      mesh.userData.groundZ = baseZ;
      mesh.userData.hoverK = 1;
      mesh.userData.pickPos = new THREE.Vector3(wx, wy, baseZ + u * 0.34);

      const blob = new THREE.Mesh(stShadowGeo, stShadowMat);
      blob.scale.setScalar(u * 1.55);
      // 接触阴影贴在实际雪面/冰面上（而不是建筑基座高度），站房埋深了阴影也不会跟着消失
      blob.position.set(wx, wy, (zCenter > 0 ? zCenter * vertScale : -0.5) + 0.12);
      blob.renderOrder = 2;
      blob.userData.blobBase = u * 1.55;
      blob.userData.blobZ = blob.position.z;
      mesh.userData.blob = blob;

      stationGroup.add(blob);
      stationGroup.add(mesh);
      stationPicks.push(mesh);
      stationMeshByName.set(s.name, mesh);
    });
    scene.add(stationGroup);
    stationGroup.visible = true;
    setLoad(88, "布置科考站与标签…");
    await nextFrame();

    // 重点站 HTML 标签
    const labelEls = [];
    STATIONS.filter(function (s) { return s.label; }).forEach(function (s) {
      const m0 = stationMeshByName.get(s.name);
      const wx = m0 ? m0.position.x : toWorldX(s.x), wy = m0 ? m0.position.y : toWorldY(s.y);
      const el = document.createElement("div");
      el.className = "lbl" + (s.country === "China" ? " cn" : "");
      el.textContent = s.name_cn || s.name;
      labelLayer.appendChild(el);
      const lz = Math.max(elevSample(wx, wy), 0) * vertScale + stUnit(s) * 1.2;
      labelEls.push({
        el: el, station: s,
        pri: s.country === "China" ? 2 : (s.name.indexOf("Amundsen-Scott") >= 0 ? 3 : 1),
        pos: new THREE.Vector3(wx, wy, lz), baseZ: lz
      });
    });

    // ---------- 南极圈（66.56°S）----------
    // EPSG:3031 极射赤面投影下纬线是同心圆：r = 2·R·k0·tan(45° + φ/2)
    const ringR = 2 * 6378137 * 0.9727 * Math.tan(Math.PI / 4 - 66.56 * Math.PI / 360) * unitsPerM;
    const ringPts = [];
    for (let i = 0; i <= 256; i++) {
      const a = i / 256 * Math.PI * 2;
      ringPts.push(new THREE.Vector3(Math.cos(a) * ringR, Math.sin(a) * ringR, 0.9));
    }
    const ringGeo = new THREE.BufferGeometry().setFromPoints(ringPts);
    const ringMat = new THREE.LineDashedMaterial({
      color: 0x9dc2da, dashSize: 9, gapSize: 7,
      transparent: true, opacity: 0.5, depthWrite: false
    });
    const ringLine = new THREE.Line(ringGeo, ringMat);
    ringLine.computeLineDistances();
    ringLine.renderOrder = 6;
    scene.add(ringLine);

    const ringEl = document.createElement("div");
    ringEl.className = "lbl";
    ringEl.textContent = "南极圈 66.56°S";
    labelLayer.appendChild(ringEl);
    labelEls.push({
      el: ringEl, pri: 0,
      pos: new THREE.Vector3(ringR * 0.66, ringR * 0.66, 1.2)
    });

    // ---------- 历史探险路线 ----------
    const expGroup = new THREE.Group();
    const expWaypoints = document.createElement("div");
    labelLayer.appendChild(expWaypoints);
    const expObjs = [];

    // 屏幕空间等宽折线（自绘 fat line）：线宽恒定、不随距离变细，支持按进度逐段显现
    function makeLineMaterial(color, widthPx, opacity) {
      return new THREE.ShaderMaterial({
        uniforms: {
          uColor: { value: new THREE.Color(color) },
          uWidth: { value: widthPx },
          uOpacity: { value: opacity },
          uProgress: { value: 1 },
          uRes: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) }
        },
        vertexShader: [
          "attribute vec3 aPrev;",
          "attribute vec3 aNext;",
          "attribute float aSide;",
          "attribute float aT;",
          "uniform vec2 uRes;",
          "uniform float uWidth;",
          "varying float vT;",
          "varying float vSide;",
          "void main() {",
          "  vT = aT; vSide = aSide;",
          "  mat4 mvp = projectionMatrix * modelViewMatrix;",
          "  vec4 c = mvp * vec4(position, 1.0);",
          "  vec4 p = mvp * vec4(aPrev, 1.0);",
          "  vec4 n = mvp * vec4(aNext, 1.0);",
          "  if (c.w < 0.05 || p.w < 0.05 || n.w < 0.05) { gl_Position = c; return; }",
          "  vec2 sc = c.xy / c.w * uRes;",
          "  vec2 sp = p.xy / p.w * uRes;",
          "  vec2 sn = n.xy / n.w * uRes;",
          "  vec2 d = sn - sp;",
          "  float len = length(d);",
          "  d = len > 0.0001 ? d / len : vec2(1.0, 0.0);",
          "  vec2 nr = vec2(-d.y, d.x);",
          "  c.xy += nr * aSide * uWidth / uRes * c.w;",
          "  gl_Position = c;",
          "}"
        ].join("\n"),
        fragmentShader: [
          "uniform vec3 uColor;",
          "uniform float uOpacity;",
          "uniform float uProgress;",
          "varying float vT;",
          "varying float vSide;",
          "void main() {",
          "  if (vT > uProgress) discard;",
          "  float edge = 1.0 - smoothstep(0.6, 1.0, abs(vSide));",
          "  gl_FragColor = vec4(uColor, uOpacity * edge);",
          "}"
        ].join("\n"),
        transparent: true, depthTest: false, depthWrite: false, side: THREE.DoubleSide
      });
    }

    function buildLine(points) {
      const n = points.length;
      const cum = new Float32Array(n);
      for (let i = 1; i < n; i++) cum[i] = cum[i - 1] + points[i].distanceTo(points[i - 1]);
      const total = cum[n - 1] || 1;
      const posArr = new Float32Array(n * 6), prevArr = new Float32Array(n * 6), nextArr = new Float32Array(n * 6);
      const sideArr = new Float32Array(n * 2), tArr = new Float32Array(n * 2);
      for (let i = 0; i < n; i++) {
        const p = points[i], pp = points[Math.max(0, i - 1)], pn = points[Math.min(n - 1, i + 1)];
        for (let s = 0; s < 2; s++) {
          const k = i * 2 + s, o = k * 3;
          posArr[o] = p.x; posArr[o + 1] = p.y; posArr[o + 2] = p.z;
          prevArr[o] = pp.x; prevArr[o + 1] = pp.y; prevArr[o + 2] = pp.z;
          nextArr[o] = pn.x; nextArr[o + 1] = pn.y; nextArr[o + 2] = pn.z;
          sideArr[k] = s === 0 ? -1 : 1;
          tArr[k] = cum[i] / total;
        }
      }
      const idx = new Uint32Array((n - 1) * 6);
      for (let i = 0; i < n - 1; i++) {
        const a = i * 2, b = a + 1, c = a + 2, d = a + 3, o = i * 6;
        idx[o] = a; idx[o + 1] = b; idx[o + 2] = c;
        idx[o + 3] = b; idx[o + 4] = d; idx[o + 5] = c;
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.BufferAttribute(posArr, 3));
      g.setAttribute("aPrev", new THREE.BufferAttribute(prevArr, 3));
      g.setAttribute("aNext", new THREE.BufferAttribute(nextArr, 3));
      g.setAttribute("aSide", new THREE.BufferAttribute(sideArr, 1));
      g.setAttribute("aT", new THREE.BufferAttribute(tArr, 1));
      g.setIndex(new THREE.BufferAttribute(idx, 1));
      return { geometry: g, cum: cum, total: total };
    }

    // 播放头贴图：柔边亮点
    const headCvs = document.createElement("canvas");
    headCvs.width = headCvs.height = 64;
    const hc = headCvs.getContext("2d");
    const hg = hc.createRadialGradient(32, 32, 0, 32, 32, 32);
    hg.addColorStop(0, "rgba(255,255,255,1)");
    hg.addColorStop(0.26, "rgba(255,255,255,0.95)");
    hg.addColorStop(0.46, "rgba(255,255,255,0.32)");
    hg.addColorStop(1, "rgba(255,255,255,0)");
    hc.fillStyle = hg; hc.fillRect(0, 0, 64, 64);
    const headTex = new THREE.CanvasTexture(headCvs);

    EXPEDITIONS.forEach(function (e) {
      const basePts = e.points.map(function (p) { return new THREE.Vector3(toWorldX(p[0]), toWorldY(p[1]), 0); });
      const flat = new THREE.CatmullRomCurve3(basePts, false, "catmullrom", 0.35);
      const walk = flat.getSpacedPoints(Math.max(320, basePts.length * 45));
      // 路线贴地：先取沿线高程，再做滑动平均，避免线在陡峭山地上被拉成锯齿
      const zs = walk.map(function (p) { return Math.max(elevSample(p.x, p.y), 0) * vertScale; });
      for (let i = 0; i < walk.length; i++) {
        let s = 0, c = 0;
        for (let j = Math.max(0, i - 8); j <= Math.min(walk.length - 1, i + 8); j++) { s += zs[j]; c++; }
        walk[i].z = s / c + 6.0;
      }
      const built = buildLine(walk);
      const zarr = built.geometry.attributes.position.array;
      const zBase = new Float32Array(zarr.length / 3);
      for (let i = 0; i < zBase.length; i++) zBase[i] = zarr[i * 3 + 2];
      const line = new THREE.Group();
      const halo = new THREE.Mesh(built.geometry, makeLineMaterial(0x07121c, 9.0, 0.5));
      const core = new THREE.Mesh(built.geometry, makeLineMaterial(e.color, 4.0, 1.0));
      halo.renderOrder = 30; core.renderOrder = 31;
      halo.frustumCulled = false; core.frustumCulled = false;
      line.add(halo); line.add(core);
      line.visible = false;
      expGroup.add(line);
      core.userData.expedition = e;

      // 播放头
      const head = new THREE.Sprite(new THREE.SpriteMaterial({
        map: headTex, transparent: true, depthTest: false, depthWrite: false, color: new THREE.Color(e.color)
      }));
      head.renderOrder = 33;
      head.visible = false;
      line.add(head);

      // 关键节点标记
      const wps = [];
      e.waypoints.forEach(function (w) {
        const wx = toWorldX(w.x), wy = toWorldY(w.y);
        const z = Math.max(elevSample(wx, wy), 0) * vertScale;
        const m = new THREE.Mesh(
          new THREE.OctahedronGeometry(3.6, 0),
          new THREE.MeshStandardMaterial({
            color: 0xf3e6c8, emissive: 0xf3e6c8, emissiveIntensity: 0.55,
            roughness: 0.4, metalness: 0.1
          })
        );
        m.position.set(wx, wy, z + 3.4);
        m.visible = false;
        expGroup.add(m);
        const el = document.createElement("div");
        el.className = "wp";
        el.innerHTML = "<i></i>" + w.name;
        el.style.display = "none";
        expWaypoints.appendChild(el);
        // 节点在路线上的进度位置
        let bi = 0, bd = 1e12;
        for (let i = 0; i < walk.length; i++) {
          const d = (walk[i].x - wx) * (walk[i].x - wx) + (walk[i].y - wy) * (walk[i].y - wy);
          if (d < bd) { bd = d; bi = i; }
        }
        wps.push({ mesh: m, el: el, pos: m.position.clone(), baseZ: m.position.z, t: built.cum[bi] / built.total });
      });

      expObjs.push({
        data: e, line: line, halo: halo, core: core, head: head, points: walk,
        geom: built.geometry, zBase: zBase,
        cum: built.cum, total: built.total, waypoints: wps, on: false,
        progress: 1, playing: false, t0: 0, dur: 8000
      });
    });
    scene.add(expGroup);
    setLoad(94, "生成探险路线…");
    await nextFrame();

    // ---------- 垂直夸大：地形、站房、路线、标签统一跟随 ----------
    const zHooks = [];
    const vertRange = document.getElementById("vertRange");
    const vertVal = document.getElementById("vertVal");
    const titleVert = document.getElementById("titleVert");
    function setVertMul(k) {
      vertMul = k;
      if (vertUniform) vertUniform.value = k;
      stationPicks.forEach(function (m) {
        m.position.z = m.userData.groundZ * k;
        if (m.userData.pickPos) m.userData.pickPos.z = m.userData.groundZ * k + (m.userData.unit || 0) * 0.34;
        if (m.userData.blob) m.userData.blob.position.z = m.userData.blob.userData.blobZ * k;
      });
      labelEls.forEach(function (l) { l.pos.z = l.baseZ * k; });
      expObjs.forEach(function (o) {
        o.waypoints.forEach(function (w) {
          w.pos.z = w.baseZ * k;
          w.mesh.position.z = w.baseZ * k;
        });
        const arr = o.geom.attributes.position.array;
        for (let i = 0; i < o.zBase.length; i++) arr[i * 3 + 2] = o.zBase[i] * k;
        o.geom.attributes.position.needsUpdate = true;
        applyExpState(o);
      });
      zHooks.forEach(function (fn) { fn(k); });
      overlaysDirty = true;
    }
    vertRange.addEventListener("change", writeHash);
    let vertQueued = false;
    vertRange.addEventListener("input", function () {
      const v = Number(vertRange.value);
      vertVal.textContent = v + "×";
      titleVert.textContent = v;
      if (!vertQueued) {
        vertQueued = true;
        requestAnimationFrame(function () {
          vertQueued = false;
          const nv = Number(vertRange.value);
          vertVal.textContent = nv + "×";
          titleVert.textContent = nv;
          setVertMul(nv / 40);
        });
      }
    });

    // ---------- 极地地标：冰下湖 / 冰芯 / 山峰 / 冰架 ----------
    const K0R = 2 * 6378137 * 0.97556;
    function llToXY(lat, lon) {
      const rho = K0R * Math.tan(Math.PI / 4 + lat * Math.PI / 360);
      return { x: rho * Math.sin(lon * Math.PI / 180), y: rho * Math.cos(lon * Math.PI / 180) };
    }
    const LANDMARKS = [
      { name: "沃斯托克冰下湖", en: "Lake Vostok", type: "冰下湖", color: "#63d6e8", lat: -77.5, lon: 106.0,
        desc: "南极最大的冰下湖，长约 250 km，湖面位于冰盖之下约 4000 m，是研究孤立水体生态与古气候的关键窗口。" },
      { name: "惠兰斯冰下湖", en: "Subglacial Lake Whillans", type: "冰下湖", color: "#63d6e8", lat: -84.24, lon: -113.7,
        desc: "2013 年 WISSARD 项目钻透冰盖取样，在湖水中发现活跃的微生物群落。" },
      { name: "甘布尔采夫冰下山脉", en: "Gamburtsev Subglacial Mountains", type: "冰下山脉", color: "#9fb8cc", lat: -80.5, lon: 77.0,
        desc: "完全被冰盖掩埋的山脉，起伏约 2700 座山峰，最高处接近 3000 m，是南极冰盖起源研究的关键区域。" },
      { name: "EPICA Dome C 冰芯", en: "EPICA Dome C Ice Core", type: "冰芯", color: "#e8c56a", lat: -75.1, lon: 123.35,
        desc: "钻取深度 3270 m，连续记录了过去约 80 万年的气候与大气成分。" },
      { name: "沃斯托克冰芯", en: "Vostok Ice Core", type: "冰芯", color: "#e8c56a", lat: -78.464, lon: 106.837,
        desc: "深 3623 m，首次完整揭示 42 万年冰期—间冰期旋回。" },
      { name: "WAIS Divide 冰芯", en: "WAIS Divide Ice Core", type: "冰芯", color: "#e8c56a", lat: -79.467, lon: -112.083,
        desc: "高分辨率记录了过去约 6.8 万年的气候变化，尤其覆盖末次冰期。" },
      { name: "难抵极", en: "Point of Inaccessibility", type: "地标", color: "#b9a6e8", lat: -82.11, lon: 54.97,
        desc: "距南极海岸线最远的点。1958 年苏联考察队在此建立临时站，留下列宁半身像。" },
      { name: "地磁南极点", en: "South Magnetic Pole", type: "地标", color: "#b9a6e8", lat: -64.07, lon: 135.88,
        desc: "地磁轴与地表交点，随地球磁场变化持续漂移，2020 年前后位于约 64.1°S、135.9°E。" },
      { name: "文森峰", en: "Mount Vinson", type: "山峰", color: "#cfd8e2", lat: -78.525, lon: -85.617, alt: 4892,
        desc: "南极洲最高峰，海拔 4892 m，位于埃尔斯沃思山脉。" },
      { name: "埃里伯斯火山", en: "Mount Erebus", type: "山峰", color: "#cfd8e2", lat: -77.53, lon: 167.17, alt: 3794,
        desc: "地球最南端的活火山，山顶保有长期存在的熔岩湖。" },
      { name: "罗斯冰架", en: "Ross Ice Shelf", type: "冰架", color: "#7fb8dd", lat: -81.5, lon: 180,
        desc: "世界最大的冰架，面积约 48 万 km²，厚度数百米，是南极冰盖重要的溢流出口。" },
      { name: "龙尼冰架", en: "Ronne Ice Shelf", type: "冰架", color: "#7fb8dd", lat: -78.5, lon: -61,
        desc: "南极第二大冰架，位于威德尔海，与菲尔希纳冰架相连。" }
    ];
    const markGroup = new THREE.Group();
    const markPicks = [];
    const markLabelEls = [];
    const markTexCache = {};
    function markIcon(color) {
      if (markTexCache[color]) return markTexCache[color];
      const S = 64, c = document.createElement("canvas");
      c.width = c.height = S;
      const g = c.getContext("2d");
      g.strokeStyle = color;
      g.lineWidth = 3.2;
      g.beginPath(); g.arc(32, 32, 14, 0, Math.PI * 2); g.stroke();
      g.fillStyle = color;
      g.beginPath();
      g.moveTo(32, 21); g.lineTo(38, 32); g.lineTo(32, 43); g.lineTo(26, 32);
      g.closePath(); g.fill();
      g.globalAlpha = 0.4;
      g.beginPath(); g.arc(32, 32, 22, 0, Math.PI * 2); g.stroke();
      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      markTexCache[color] = tex;
      return tex;
    }
    LANDMARKS.forEach(function (lm) {
      const mp = llToXY(lm.lat, lm.lon);
      const wx = toWorldX(mp.x), wy = toWorldY(mp.y);
      const ez = Math.max(elevSample(wx, wy), 0) * vertScale;
      lm._elev = Math.round(elevSample(wx, wy));
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({
        map: markIcon(lm.color), transparent: true, depthTest: false, depthWrite: false, fog: false
      }));
      sp.position.set(wx, wy, ez + 5);
      sp.scale.set(11, 11, 1);
      sp.renderOrder = 20;
      sp.userData.landmark = lm;
      sp.userData.baseZ = ez + 5;
      sp.userData.pickPos = new THREE.Vector3(wx, wy, ez + 5);
      markGroup.add(sp);
      markPicks.push(sp);
      const el = document.createElement("div");
      el.className = "lbl lm";
      el.textContent = lm.name;
      el.style.color = lm.color;
      labelLayer.appendChild(el);
      markLabelEls.push({ el: el, pos: sp.position.clone(), baseZ: ez + 5 });
    });
    scene.add(markGroup);
    const tgMarks = document.getElementById("tgMarks");
    tgMarks.addEventListener("change", function () {
      markGroup.visible = tgMarks.checked;
      markLabelEls.forEach(function (l) { l.el.style.display = tgMarks.checked ? "" : "none"; });
      overlaysDirty = true;
      if (typeof writeHash === "function") writeHash();
    });
    zHooks.push(function (k) {
      markPicks.forEach(function (sp) {
        sp.position.z = sp.userData.baseZ * k;
        sp.userData.pickPos.z = sp.userData.baseZ * k;
      });
      markLabelEls.forEach(function (l) { l.pos.z = l.baseZ * k; });
    });

    function showLandmark(lm) {
      elKind.textContent = "极地地标";
      elName.textContent = lm.name;
      elSub.textContent = lm.en;
      elResult.style.display = "none";
      elWp.style.display = "none";
      document.getElementById("profile").style.display = "none";
      const rows = [];
      rows.push("<div><b>类型</b>" + lm.type + "</div>");
      rows.push("<div><b>坐标</b>" + Math.abs(lm.lat).toFixed(2) + "°S " + Math.abs(lm.lon).toFixed(2) + (lm.lon >= 0 ? "°E" : "°W") + "</div>");
      if (lm.alt) rows.push("<div><b>海拔</b>" + lm.alt + " m</div>");
      else if (isFinite(lm._elev)) rows.push("<div><b>冰面</b>" + lm._elev + " m</div>");
      elRows.innerHTML = rows.join("");
      elSummary.textContent = lm.desc;
      elSummary.style.display = "block";
      infoBox.classList.add("show");
      infoBox.scrollTop = 0;
    }

    // ---------- 图层交互 ----------
    const tgStations = document.getElementById("tgStations");
    document.getElementById("tgCircle").addEventListener("change", function () {
      ringLine.visible = this.checked;
      ringEl.style.display = this.checked ? "" : "none";
      overlaysDirty = true;
      if (typeof writeHash === "function") writeHash();
    });
    // 底图 / 专题图层切换：统一走 applyMode，图例随图层更新
    const legendBox = document.getElementById("legend");
    const legendTitle = document.getElementById("legendTitle");
    const legendBar = document.getElementById("legendBar");
    const legendLabels = document.getElementById("legendLabels");
    const ELEV_GRAD = "linear-gradient(to right, #c4d6e2 0%, #d2e1ec 3%, #deeaf3 12%, #e8f2f9 27%, #f1f7fb 44%, #f7fbfd 65%, #fcfdff 100%)";
    const MODE_META = {
      0: { title: "冰面高程", grad: ELEV_GRAD, labels: ["0", "500", "1100", "1800", "2600", "3300", "4090 m"] },
      1: { title: "冰面高程 · 200 m 等高线", grad: ELEV_GRAD, labels: ["0", "500", "1100", "1800", "2600", "3300", "4090 m"] },
      2: { title: "冰面类型", grad: "linear-gradient(to right, #7a6a55 0%, #7a6a55 24%, #4f9ed6 30%, #4f9ed6 52%, #b0d0e4 58%, #b0d0e4 72%, #fcfcfc 78%, #fcfcfc 100%)", labels: ["裸岩", "蓝冰", "冰架", "雪面"] },
      3: { title: "冰下床面高程", grad: "linear-gradient(to right, #14243c 0%, #34548c 30%, #547cac 58%, #8caccc 100%)", labels: ["低", "中", "高"] },
      4: { title: "冰面流速 (m/yr)", grad: "linear-gradient(to right, #e1ecf4 0%, #b0d4e4 18%, #68b2d0 36%, #58c5a6 52%, #ced680 68%, #eea864 84%, #e2584a 100%)", labels: ["0", "7", "60", "460", "3500"] },
      5: { title: "冰厚 (m)", grad: "linear-gradient(to right, #e2eef6 0%, #acd0e9 20%, #70a4d8 42%, #4672b4 63%, #385296 82%, #604492 100%)", labels: ["0", "1200", "2400", "3600", "4800"] },
      6: { title: "积累率 (m 冰当量/年)", grad: "linear-gradient(to right, #2e405c 0%, #34648c 18%, #3e98ac 36%, #6cc69e 55%, #ced884 74%, #f0b26e 88%, #ee785c 100%)", labels: ["0", "0.35", "0.7", "1.05", "1.4"] },
      7: { title: "年均表面温度 (°C)", grad: "linear-gradient(to right, #5660b6 0%, #5088c6 28%, #70b6ca 52%, #acceb8 72%, #e4c296 88%, #e49678 100%)", labels: ["-60", "-48", "-35", "-22", "-10"] },
      8: { title: "冰类型", grad: "linear-gradient(to right, #0a131c 0%, #0a131c 28%, #74c4e0 34%, #74c4e0 62%, #e6eef5 70%, #e6eef5 100%)", labels: ["海洋", "冰架", "接地冰"] }
    };

    function setLegend(m) {
      const meta = MODE_META[m];
      if (!meta) { legendBox.style.display = "none"; return; }
      legendBox.style.display = "";
      const suffix = (compareMode >= 0 && blendPct > 0) ? " · 对比 " + blendPct + "%" : "";
      legendTitle.textContent = meta.title + suffix;
      legendBar.style.background = meta.grad;
      legendLabels.innerHTML = meta.labels.map(function (t) { return "<span>" + t + "</span>"; }).join("");
    }

    let compareMode = -1, blendPct = 55;
    const cmpModeSel = document.getElementById("cmpMode");
    const cmpBlend = document.getElementById("cmpBlend");
    const cmpVal = document.getElementById("cmpVal");

    function modeSrc(m) {
      return m === 1 ? layerTex.hypsoCv
        : m === 2 ? layerTex.analysisCv
        : m === 3 ? (layerTex.bedCv || imgs[1])
        : m === 4 ? themeImg.velocity
        : m === 5 ? themeImg.thickness
        : m === 6 ? themeImg.accumulation
        : m === 7 ? themeImg.temperature
        : m === 8 ? themeImg.shelf
        : imgs[1];
    }

    // 底图与对比图层各一张纹理，由着色器按 uCompareMix 混合；拖动滑杆只改 uniform
    function paintLayer() {
      // 分层设色 / 蓝冰图层首次被用到时才生成，避免拖慢首屏
      if (!derivedBuilt && (currentMode === 1 || currentMode === 2 || compareMode === 1 || compareMode === 2)) {
        buildDerivedLayers();
      }
      const src = modeSrc(currentMode);
      if (!src) return;
      const cmp = compareMode >= 0 ? modeSrc(compareMode) : null;
      const useCmp = !!cmp && blendPct > 0;
      // 专题图层是数据色带，降低正面光与反照率，避免高光把色带冲成纯白
      const theme = currentMode >= 4 || (useCmp && compareMode >= 4);
      terrainMat.color.setScalar(theme ? 0.8 : 1);
      sun.intensity = theme ? 2.4 : 2.8;
      rim.intensity = theme ? 0.45 : 0.5;
      renderer.toneMappingExposure = theme ? 1.08 : 0.95;
      colorCtx.clearRect(0, 0, IMG_W, IMG_H);
      colorCtx.drawImage(src, 0, 0, IMG_W, IMG_H);
      colorTex.needsUpdate = true;
      if (cmp) {
        cmpCtx.clearRect(0, 0, IMG_W, IMG_H);
        cmpCtx.drawImage(cmp, 0, 0, IMG_W, IMG_H);
        cmpTex.needsUpdate = true;
      }
      if (cmpUniforms) {
        cmpUniforms.uCompareTex.value = cmp ? cmpTex : colorTex;
        cmpUniforms.uCompareMix.value = cmp ? blendPct / 100 : 0;
      }
    }

    function applyMode(m) {
      currentMode = m;
      paintLayer();
      setLegend(m);
      document.querySelectorAll("#layers button[data-mode]").forEach(function (b) {
        b.classList.toggle("on", Number(b.dataset.mode) === m);
      });
    }

    function updateCompare() {
      compareMode = cmpModeSel.value === "" ? -1 : Number(cmpModeSel.value);
      cmpBlend.disabled = compareMode < 0;
      paintLayer();
      setLegend(currentMode);
      if (typeof writeHash === "function") writeHash();
    }
    cmpModeSel.addEventListener("change", updateCompare);
    cmpBlend.addEventListener("input", function () {
      blendPct = Number(cmpBlend.value);
      cmpVal.textContent = blendPct + "%";
      if (cmpUniforms) {
        cmpUniforms.uCompareTex.value = compareMode >= 0 ? cmpTex : colorTex;
        cmpUniforms.uCompareMix.value = compareMode >= 0 ? blendPct / 100 : 0;
      }
      setLegend(currentMode);
    });

    document.querySelectorAll("#layers button[data-mode]").forEach(function (btn) {
      btn.addEventListener("click", function () { applyMode(Number(btn.dataset.mode)); writeHash(); });
    });
    tgStations.addEventListener("change", function () {
      stationGroup.visible = tgStations.checked;
      labelEls.forEach(function (l) { l.el.style.display = tgStations.checked ? "" : "none"; });
      overlaysDirty = true;
      if (typeof writeHash === "function") writeHash();
    });
    const tgGrid = document.getElementById("tgGrid");
    tgGrid.addEventListener("change", function () {
      gridUniforms.uGrid.value = tgGrid.checked ? 1 : 0;
      if (typeof writeHash === "function") writeHash();
    });

    // 把进度写进线条材质、播放头与途经点
    function applyExpState(o) {
      o.halo.material.uniforms.uProgress.value = o.progress;
      o.core.material.uniforms.uProgress.value = o.progress;
      overlaysDirty = true;
      const target = o.progress * o.total;
      let lo = 0, hi = o.cum.length - 1;
      while (lo < hi - 1) { const mid = (lo + hi) >> 1; if (o.cum[mid] <= target) lo = mid; else hi = mid; }
      const seg = (o.cum[hi] - o.cum[lo]) || 1;
      o.head.position.lerpVectors(o.points[lo], o.points[hi], Math.max(0, Math.min(1, (target - o.cum[lo]) / seg)));
      o.head.position.z *= vertMul;
      o.head.visible = o.playing;
      o.waypoints.forEach(function (w) {
        const vis = o.on && w.t <= o.progress + 1e-4;
        w.mesh.visible = vis;
        w.el.style.display = vis ? "" : "none";
      });
    }

    function updatePlayButtons() {
      expObjs.forEach(function (o) {
        const b = document.querySelector('button[data-play="' + o.data.id + '"]');
        if (b) b.classList.toggle("on", o.playing);
      });
      document.querySelectorAll("#timeline .tlmark").forEach(function (b) {
        const o = expObjs.find(function (x) { return x.data.id === b.dataset.exp; });
        b.classList.toggle("on", !!(o && o.on));
      });
      document.querySelectorAll("#tlList .tlchip").forEach(function (b) {
        const o = expObjs.find(function (x) { return x.data.id === b.dataset.chip; });
        b.classList.toggle("on", !!(o && o.on));
      });
      if (syncMobileRows) syncMobileRows();
    }

    function playExp(id) {
      const o = expObjs.find(function (x) { return x.data.id === id; });
      if (!o) return;
      if (!o.on) setExp(id, true, true);
      o.playing = true;
      o.t0 = performance.now();
      o.dur = Math.max(5200, Math.min(13000, o.total * 30));
      o.progress = 0;
      applyExpState(o);
      updatePlayButtons();
    }

    function setExp(id, on, noPlay) {
      const o = expObjs.find(function (x) { return x.data.id === id; });
      if (!o) return;
      o.on = on;
      o.line.visible = on;
      const cb = document.querySelector('input[data-exp="' + id + '"]');
      if (cb) cb.checked = on;
      if (on) {
        showExpedition(o.data);
        if (noPlay) { o.progress = 1; o.playing = false; applyExpState(o); } else playExp(id);
      } else {
        o.playing = false;
        o.progress = 1;
        applyExpState(o);
      }
      updatePlayButtons();
    }

    document.querySelectorAll("#layers input[data-exp]").forEach(function (cb) {
      cb.addEventListener("change", function () { setExp(cb.dataset.exp, cb.checked); writeHash(); });
    });
    document.querySelectorAll("#layers button[data-play]").forEach(function (btn) {
      btn.addEventListener("click", function (ev) {
        ev.stopPropagation();
        playExp(btn.dataset.play);
      });
    });
    document.querySelectorAll("#layers .row.exp").forEach(function (row) {
      row.addEventListener("click", function (ev) {
        if (ev.target.tagName === "INPUT" || ev.target.tagName === "BUTTON") return;
        const cb = row.querySelector("input");
        cb.checked = !cb.checked;
        setExp(row.dataset.exp, cb.checked);
      });
    });

    // 默认展示阿蒙森路线；无分享链接时在载入后自动播放一次
    (function () {
      const first = expObjs[0];
      if (!first) return;
      setExp(first.data.id, true, true);
      // 窄屏不自动弹出详情卡，避免遮住地图
      if (window.innerWidth <= 680) infoBox.classList.remove("show");
      else if (!location.hash) setTimeout(function () { playExp(first.data.id); }, 1100);
    })();

    // ---------- 探险时间轴 ----------
    (function buildTimeline() {
      const tlTrack = document.getElementById("tlTrack");
      const tlList = document.getElementById("tlList");
      const SHORT = { amundsen: "阿蒙森", scott: "斯科特", shackleton: "沙克尔顿", endurance: "耐力号", byrd: "伯德", fuchs: "富克斯" };
      const yrs = EXPEDITIONS.map(function (e) { return parseInt(e.years, 10); }).filter(function (n) { return !isNaN(n); });
      const y0 = Math.min.apply(null, yrs), y1 = Math.max.apply(null, yrs);
      const span = Math.max(1, y1 - y0);
      const axis = document.createElement("div");
      axis.className = "tlaxis";
      tlTrack.appendChild(axis);
      EXPEDITIONS.forEach(function (e) {
        const yr = parseInt(e.years, 10);
        const pct = 4 + (yr - y0) / span * 92;
        const b = document.createElement("button");
        b.className = "tlmark";
        b.style.left = pct + "%";
        b.dataset.exp = e.id;
        b.title = e.name + " · " + e.years;
        b.innerHTML = '<i style="background:' + e.color + '"></i><span>' + yr + "</span>";
        b.addEventListener("click", function () { playExp(e.id); });
        tlTrack.appendChild(b);
      });
      EXPEDITIONS.forEach(function (e) {
        const c = document.createElement("button");
        c.className = "tlchip";
        c.dataset.chip = e.id;
        c.title = e.name + " · " + e.years;
        c.innerHTML = '<i style="background:' + e.color + '"></i>' + (SHORT[e.id] || e.name);
        c.addEventListener("click", function () {
          const o = expObjs.find(function (x) { return x.data.id === e.id; });
          if (!o) return;
          setExp(e.id, !o.on, false);
          writeHash();
        });
        tlList.appendChild(c);
      });
      updatePlayButtons();
    })();

    // ---------- 探险海拔剖面 ----------
    function renderProfile(e) {
      const o = expObjs.find(function (x) { return x.data.id === e.id; });
      if (!o) { profileEl.style.display = "none"; return; }
      const N = 140;
      const totalKm = o.total / unitsPerM / 1000;
      let min = Infinity, max = -Infinity;
      const samples = [];
      for (let i = 0; i <= N; i++) {
        const dist = o.total * i / N;
        let lo = 0, hi = o.cum.length - 1;
        while (lo < hi - 1) { const mid = (lo + hi) >> 1; if (o.cum[mid] <= dist) lo = mid; else hi = mid; }
        const seg = (o.cum[hi] - o.cum[lo]) || 1;
        const t = Math.max(0, Math.min(1, (dist - o.cum[lo]) / seg));
        const x = o.points[lo].x + (o.points[hi].x - o.points[lo].x) * t;
        const y = o.points[lo].y + (o.points[hi].y - o.points[lo].y) * t;
        const el = Math.max(0, elevSample(x, y));
        if (el < min) min = el;
        if (el > max) max = el;
        samples.push({ d: dist / unitsPerM / 1000, el: el });
      }
      const W = 288, H = 84, padL = 4, padR = 4, padT = 7, padB = 16;
      const span = Math.max(1, max - min);
      const px = function (d) { return padL + d / Math.max(1, totalKm) * (W - padL - padR); };
      const py = function (el) { return padT + (1 - (el - min) / span) * (H - padT - padB); };
      const line = samples.map(function (s) { return px(s.d).toFixed(1) + "," + py(s.el).toFixed(1); }).join(" ");
      const area = padL + "," + (H - padB) + " " + line + " " + (W - padR) + "," + (H - padB);
      let wp = "";
      o.waypoints.forEach(function (w) {
        const x = px(w.t * totalKm);
        wp += '<line x1="' + x.toFixed(1) + '" y1="' + padT + '" x2="' + x.toFixed(1) + '" y2="' + (H - padB) + '" stroke="rgba(180,205,220,.22)" stroke-dasharray="2 3"/>';
      });
      profileEl.innerHTML =
        '<div class="ptitle">海拔剖面 · ' + Math.round(totalKm) + ' km · ' + Math.round(min) + "–" + Math.round(max) + " m</div>" +
        '<svg viewBox="0 0 ' + W + " " + H + '" preserveAspectRatio="none">' +
        '<polygon points="' + area + '" fill="' + e.color + '" opacity="0.15"/>' +
        '<polyline points="' + line + '" fill="none" stroke="' + e.color + '" stroke-width="1.4" vector-effect="non-scaling-stroke"/>' +
        wp +
        '<text x="' + padL + '" y="' + (H - 4) + '" fill="#7d94a3" font-size="8">0</text>' +
        '<text x="' + (W - padR) + '" y="' + (H - 4) + '" fill="#7d94a3" font-size="8" text-anchor="end">' + Math.round(totalKm) + ' km</text>' +
        "</svg>";
      profileEl.style.display = "block";
    }

    // ---------- 视角预设 ----------
    const VIEWS = {
      all: { p: [640, -930, 400], t: [0, 30, 0] },
      tam: { p: [120, -360, 130], t: [26, -193, 34] },
      ross: { p: [-5, -505, 150], t: [-5, -247, 10] },
      weddell: { p: [-430, 300, 160], t: [-250, 120, 8] },
      dome: { p: [330, -120, 175], t: [182, -35, 46] },
      pole: { p: [52, -172, 150], t: [-4, -77, 30] }
    };
    function flyCamera(pv, tv, dur) {
      controls.autoRotate = false;
      fly = {
        p0: camera.position.clone(), q0: controls.target.clone(),
        p1: new THREE.Vector3(pv[0], pv[1], pv[2]),
        q1: new THREE.Vector3(tv[0], tv[1], tv[2]),
        t0: performance.now(), dur: dur || 1100
      };
    }
    document.querySelectorAll("#views button").forEach(function (b) {
      b.addEventListener("click", function () {
        const v = VIEWS[b.dataset.view];
        if (!v) return;
        flyCamera(v.p, v.t);
        document.querySelectorAll("#views button").forEach(function (x) { x.classList.toggle("on", x === b); });
        writeHash();
      });
    });

    // 键盘：1–6 切换视角，R 复位，Esc 关闭信息面板
    const VIEW_KEYS = ["all", "tam", "ross", "weddell", "dome", "pole"];
    window.addEventListener("keydown", function (ev) {
      const tag = ev.target && ev.target.tagName;
      if (tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA") return;
      if (ev.key === "Escape") { infoBox.classList.remove("show"); return; }
      const n = Number(ev.key);
      if (n >= 1 && n <= VIEW_KEYS.length) {
        const b = document.querySelector('#views button[data-view="' + VIEW_KEYS[n - 1] + '"]');
        if (b) b.click();
        return;
      }
      if (ev.key.toLowerCase() === "r") {
        const b = document.querySelector('#views button[data-view="all"]');
        if (b) b.click();
      }
    });

    // ---------- 移动端工具条：视角 / 路线 / 探针 / 测距 ----------
    const VIEW_LABELS = ["全景", "横贯山脉", "罗斯冰架", "威德尔海", "东南极高原", "南极点"];
    const mtools = document.getElementById("mtools");
    const msheet = document.getElementById("msheet");
    const msheetBody = document.getElementById("msheetBody");
    let msheetKind = "";
    function closeMsheet() {
      msheet.classList.remove("open");
      msheetKind = "";
      mtools.querySelectorAll("button[data-sheet]").forEach(function (b) { b.classList.remove("on"); });
    }
    function syncMrows() {
      msheetBody.querySelectorAll(".mrow").forEach(function (row) {
        const o = expObjs.find(function (x) { return x.data.id === row.dataset.row; });
        row.classList.toggle("on", !!(o && o.on));
      });
    }
    function renderMsheet(kind) {
      msheetBody.innerHTML = "";
      if (kind === "views") {
        VIEW_KEYS.forEach(function (id, i) {
          const b = document.createElement("button");
          b.className = "msview";
          b.textContent = VIEW_LABELS[i];
          const desktop = document.querySelector('#views button[data-view="' + id + '"]');
          if (desktop && desktop.classList.contains("on")) b.classList.add("on");
          b.addEventListener("click", function () {
            if (desktop) desktop.click();
            closeMsheet();
          });
          msheetBody.appendChild(b);
        });
      } else {
        EXPEDITIONS.forEach(function (e) {
          const row = document.createElement("div");
          row.className = "mrow";
          row.dataset.row = e.id;
          const name = document.createElement("button");
          name.className = "mname";
          name.innerHTML = '<i style="background:' + e.color + '"></i>' + e.name;
          name.addEventListener("click", function () {
            const o = expObjs.find(function (x) { return x.data.id === e.id; });
            if (!o) return;
            setExp(e.id, !o.on, false);
            syncMrows();
            writeHash();
          });
          const play = document.createElement("button");
          play.className = "mplay";
          play.textContent = "▶";
          play.title = "播放路线";
          play.addEventListener("click", function () { closeMsheet(); playExp(e.id); });
          row.appendChild(name);
          row.appendChild(play);
          msheetBody.appendChild(row);
        });
        syncMrows();
      }
    }
    syncMobileRows = syncMrows;
    mtools.querySelectorAll("button[data-sheet]").forEach(function (b) {
      b.addEventListener("click", function () {
        const kind = b.dataset.sheet;
        if (msheetKind === kind) { closeMsheet(); return; }
        msheetKind = kind;
        infoBox.classList.remove("show");
        mtools.querySelectorAll("button[data-sheet]").forEach(function (x) { x.classList.toggle("on", x === b); });
        msheet.classList.add("open");
        renderMsheet(kind);
      });
    });
    document.getElementById("mProbe").addEventListener("click", function () {
      closeMsheet();
      document.getElementById("toolProbe").click();
    });
    document.getElementById("mMeasure").addEventListener("click", function () {
      closeMsheet();
      document.getElementById("toolMeasure").click();
    });
    document.getElementById("mClear").addEventListener("click", function () {
      closeMsheet();
      document.getElementById("toolClear").click();
    });

    // ---------- 地形探针与测距 ----------
    const measureOut = document.getElementById("measureOut");
    const toolProbe = document.getElementById("toolProbe");
    const toolMeasure = document.getElementById("toolMeasure");
    const toolClear = document.getElementById("toolClear");
    let activeTool = null;
    const probeGroup = new THREE.Group();
    scene.add(probeGroup);
    const probeTex = (function () {
      const S = 64, c = document.createElement("canvas");
      c.width = c.height = S;
      const g = c.getContext("2d");
      g.strokeStyle = "#8fe0c0";
      g.lineWidth = 3;
      g.beginPath(); g.arc(32, 32, 15, 0, Math.PI * 2); g.stroke();
      g.beginPath(); g.moveTo(32, 10); g.lineTo(32, 20); g.moveTo(32, 44); g.lineTo(32, 54);
      g.moveTo(10, 32); g.lineTo(20, 32); g.moveTo(44, 32); g.lineTo(54, 32); g.stroke();
      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      return tex;
    })();
    let probeMarker = null, measureLine = null;
    const measurePts = [];

    function setTool(t) {
      activeTool = activeTool === t ? null : t;
      toolProbe.classList.toggle("on", activeTool === "probe");
      toolMeasure.classList.toggle("on", activeTool === "measure");
      const mp = document.getElementById("mProbe"), mm = document.getElementById("mMeasure");
      if (mp) mp.classList.toggle("on", activeTool === "probe");
      if (mm) mm.classList.toggle("on", activeTool === "measure");
      renderer.domElement.style.cursor = activeTool ? "crosshair" : "grab";
    }
    toolProbe.addEventListener("click", function () { setTool("probe"); });
    toolMeasure.addEventListener("click", function () { setTool("measure"); });
    toolClear.addEventListener("click", function () {
      if (probeMarker) { probeGroup.remove(probeMarker); probeMarker = null; }
      clearMeasure();
    });

    const probeRay = new THREE.Raycaster();
    const probeNdc = new THREE.Vector2();
    // 高程场步进求交：比在 250 万三角形上做射线求交稳定且快
    function pickTerrain(mx, my) {
      probeNdc.set(mx / window.innerWidth * 2 - 1, -(my / window.innerHeight) * 2 + 1);
      probeRay.setFromCamera(probeNdc, camera);
      const o = probeRay.ray.origin, d = probeRay.ray.direction;
      const STEP = 3.2;
      for (let i = 1; i <= 1400; i++) {
        const dist = i * STEP;
        const x = o.x + d.x * dist, y = o.y + d.y * dist, z = o.z + d.z * dist;
        const g = Math.max(elevSample(x, y), 0) * vertScale * vertMul;
        if (z <= g + 0.05) {
          let a = dist - STEP, b = dist;
          for (let k = 0; k < 14; k++) {
            const m2 = (a + b) / 2;
            const x2 = o.x + d.x * m2, y2 = o.y + d.y * m2, z2 = o.z + d.z * m2;
            const g2 = Math.max(elevSample(x2, y2), 0) * vertScale * vertMul;
            if (z2 <= g2) b = m2; else a = m2;
          }
          const fx = o.x + d.x * b, fy = o.y + d.y * b;
          return { x: fx, y: fy, z: Math.max(elevSample(fx, fy), 0) * vertScale * vertMul };
        }
      }
      return null;
    }

    const K0M = 2 * 6378137 * 0.97556;
    function worldToLL(wx, wy) {
      const xm = (wx + worldW / 2) / worldW * spanX + BOUNDS[0];
      const ym = (wy + worldH / 2) / worldH * spanY + BOUNDS[1];
      const rho = Math.hypot(xm, ym);
      return {
        lat: (2 * Math.atan(rho / K0M) - Math.PI / 2) * 180 / Math.PI,
        lon: Math.atan2(xm, ym) * 180 / Math.PI
      };
    }
    function haversine(lat1, lon1, lat2, lon2) {
      const R = 6371000;
      const dLat = (lat2 - lat1) * Math.PI / 180, dLon = (lon2 - lon1) * Math.PI / 180;
      const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
      return 2 * R * Math.asin(Math.min(1, Math.sqrt(a)));
    }

    function placeProbe(hit) {
      if (probeMarker) probeGroup.remove(probeMarker);
      probeMarker = new THREE.Sprite(new THREE.SpriteMaterial({
        map: probeTex, transparent: true, depthTest: false, depthWrite: false, fog: false
      }));
      probeMarker.scale.set(13, 13, 1);
      probeMarker.position.set(hit.x, hit.y, hit.z + 1.2);
      probeMarker.userData.baseZ = hit.z + 1.2;
      probeMarker.renderOrder = 42;
      probeGroup.add(probeMarker);
    }

    function showProbe(hit) {
      const ll = worldToLL(hit.x, hit.y);
      const el = elevSample(hit.x, hit.y);
      const dx = elevSample(hit.x + 0.5, hit.y) - elevSample(hit.x - 0.5, hit.y);
      const dy = elevSample(hit.x, hit.y + 0.5) - elevSample(hit.x, hit.y - 0.5);
      const slope = Math.atan(Math.hypot(dx, dy) / (1 / unitsPerM)) * 180 / Math.PI;
      elKind.textContent = "地形探针";
      elName.textContent = Math.abs(ll.lat).toFixed(2) + "°S  " + Math.abs(ll.lon).toFixed(2) + (ll.lon >= 0 ? "°E" : "°W");
      elSub.textContent = "REMA v2 冰面高程";
      elResult.style.display = "none";
      elWp.style.display = "none";
      profileEl.style.display = "none";
      elRows.innerHTML =
        "<div><b>冰面高程</b>" + Math.round(el) + " m</div>" +
        "<div><b>表面坡度</b>" + slope.toFixed(1) + "°</div>" +
        "<div><b>距南极点</b>" + Math.round((90 - Math.abs(ll.lat)) * 111.32) + " km</div>" +
        "<div><b>投影坐标</b>" + Math.round((hit.x + worldW / 2) / worldW * spanX + BOUNDS[0]) / 1000 + " / " + Math.round((hit.y + worldH / 2) / worldH * spanY + BOUNDS[1]) / 1000 + " km</div>";
      elSummary.textContent = "数值由 REMA 冰面 DEM 双线性插值得到，受网格分辨率与垂直夸大影响，仅供地形判读参考。";
      elSummary.style.display = "block";
      infoBox.classList.add("show");
      infoBox.scrollTop = 0;
    }

    function clearMeasure() {
      if (measureLine) {
        measureLine.traverse(function (m) { if (m.geometry) m.geometry.dispose(); });
        scene.remove(measureLine);
        measureLine = null;
      }
      measurePts.forEach(function (p) { probeGroup.remove(p.sp); });
      measurePts.length = 0;
      measureOut.classList.remove("show");
      measureOut.textContent = "";
    }

    function addMeasurePoint(hit) {
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({
        map: probeTex, transparent: true, depthTest: false, depthWrite: false, fog: false,
        color: new THREE.Color("#f0d9a0")
      }));
      sp.scale.set(9, 9, 1);
      sp.position.set(hit.x, hit.y, hit.z + 1);
      sp.renderOrder = 42;
      probeGroup.add(sp);
      measurePts.push({ sp: sp, baseZ: hit.z + 1 });
      if (measurePts.length < 2) {
        measureOut.textContent = "已取第 1 点，请点击第 2 点";
        measureOut.classList.add("show");
        return;
      }
      const a = measurePts[0].sp.position, b = measurePts[1].sp.position;
      const n = 64, pts = [];
      for (let i = 0; i <= n; i++) {
        const x = a.x + (b.x - a.x) * i / n, y = a.y + (b.y - a.y) * i / n;
        pts.push(new THREE.Vector3(x, y, Math.max(elevSample(x, y), 0) * vertScale + 2.2));
      }
      const built = buildLine(pts);
      const grp = new THREE.Group();
      const halo = new THREE.Mesh(built.geometry, makeLineMaterial(0x07121c, 7.5, 0.55));
      const core = new THREE.Mesh(built.geometry, makeLineMaterial(0x8fe0c0, 3.0, 1));
      halo.renderOrder = 40; core.renderOrder = 41;
      grp.add(halo); grp.add(core);
      scene.add(grp);
      const zarr = built.geometry.attributes.position.array;
      const zbase = new Float32Array(zarr.length / 3);
      for (let i = 0; i < zbase.length; i++) zbase[i] = zarr[i * 3 + 2];
      grp.userData.geom = built.geometry;
      grp.userData.zBase = zbase;
      measureLine = grp;
      const la = worldToLL(a.x, a.y), lb = worldToLL(b.x, b.y);
      const d = haversine(la.lat, la.lon, lb.lat, lb.lon);
      const dh = Math.round(elevSample(b.x, b.y) - elevSample(a.x, a.y));
      measureOut.textContent = "地表距离 " + (d / 1000).toFixed(0) + " km · 高差 " + (dh >= 0 ? "+" : "") + dh + " m";
      measureOut.classList.add("show");
    }

    zHooks.push(function (k) {
      if (probeMarker) probeMarker.position.z = probeMarker.userData.baseZ * k;
      measurePts.forEach(function (p) { p.sp.position.z = p.baseZ * k; });
      if (measureLine) {
        const arr = measureLine.userData.geom.attributes.position.array;
        const zb = measureLine.userData.zBase;
        for (let i = 0; i < zb.length; i++) arr[i * 3 + 2] = zb[i] * k;
        measureLine.userData.geom.attributes.position.needsUpdate = true;
      }
    });

    // ---------- 视角与状态分享 ----------
    let hashTimer = 0;
    function writeHash() {
      if (hashTimer) return;
      hashTimer = setTimeout(function () {
        hashTimer = 0;
        const st = {
          m: currentMode, c: compareMode, b: blendPct, z: Number(vertRange.value),
          p: [+camera.position.x.toFixed(1), +camera.position.y.toFixed(1), +camera.position.z.toFixed(1)],
          t: [+controls.target.x.toFixed(1), +controls.target.y.toFixed(1), +controls.target.z.toFixed(1)],
          s: tgStations.checked ? 1 : 0, k: document.getElementById("tgCircle").checked ? 1 : 0,
          g: tgGrid.checked ? 1 : 0, l: tgMarks.checked ? 1 : 0,
          e: expObjs.filter(function (o) { return o.on; }).map(function (o) { return o.data.id; })
        };
        try { history.replaceState(null, "", "#" + encodeURIComponent(JSON.stringify(st))); } catch (e) { }
      }, 220);
    }
    controls.addEventListener("end", writeHash);
    window.addEventListener("hashchange", applyHash);

    function applyHash() {
      if (!location.hash || location.hash.length < 3) return;
      let st;
      try { st = JSON.parse(decodeURIComponent(location.hash.slice(1))); } catch (e) { return; }
      if (!st || typeof st !== "object") return;
      if (typeof st.b === "number") {
        blendPct = st.b; cmpBlend.value = st.b; cmpVal.textContent = st.b + "%";
      }
      if (typeof st.c === "number") {
        compareMode = st.c >= 0 ? st.c : -1;
        cmpModeSel.value = st.c >= 0 ? String(st.c) : "";
        cmpBlend.disabled = compareMode < 0;
      }
      if (typeof st.m === "number") applyMode(st.m);
      else if (compareMode >= 0) { paintLayer(); setLegend(currentMode); }
      if (typeof st.z === "number") {
        vertRange.value = st.z; vertVal.textContent = st.z + "×"; titleVert.textContent = st.z;
        setVertMul(st.z / 40);
      }
      function setToggle(el, val) {
        if (el && typeof val === "number") { el.checked = !!val; el.dispatchEvent(new Event("change")); }
      }
      setToggle(tgStations, st.s);
      setToggle(document.getElementById("tgCircle"), st.k);
      setToggle(tgGrid, st.g);
      setToggle(tgMarks, st.l);
      if (Array.isArray(st.e)) {
        expObjs.forEach(function (o) { setExp(o.data.id, st.e.indexOf(o.data.id) >= 0, true); });
        infoBox.classList.remove("show");
      }
      if (Array.isArray(st.p) && st.p.length === 3 && Array.isArray(st.t) && st.t.length === 3) {
        camera.position.set(st.p[0], st.p[1], st.p[2]);
        controls.target.set(st.t[0], st.t[1], st.t[2]);
        controls.update();
        overlaysDirty = true;
      }
    }

    // ---------- 拾取 ----------
    // 路线是细线，射线求交给不了合适的容差，改用屏幕空间就近判定
    const pickV = new THREE.Vector3();
    function pickExpedition(mx, my) {
      let best = null, bd = 81;
      const w = window.innerWidth, h = window.innerHeight;
      expObjs.forEach(function (o) {
        if (!o.on) return;
        for (let i = 0; i < o.points.length; i++) {
          pickV.copy(o.points[i]).project(camera);
          if (pickV.z > 1 || pickV.z < -1) continue;
          const sx = (pickV.x * 0.5 + 0.5) * w - mx, sy = (-pickV.y * 0.5 + 0.5) * h - my;
          const d = sx * sx + sy * sy;
          if (d < bd) { bd = d; best = o; }
        }
      });
      return best;
    }

    // 站房是低矮的小体量，射线求交在远景下几乎打不中，改用屏幕空间就近判定
    const stV = new THREE.Vector3();
    function pickStation(mx, my) {
      let best = null, bd = 16 * 16;
      const w = window.innerWidth, h = window.innerHeight;
      for (let i = 0; i < stationPicks.length; i++) {
        const m = stationPicks[i];
        stV.copy(m.userData.pickPos).project(camera);
        if (stV.z > 1 || stV.z < -1) continue;
        const sx = (stV.x * 0.5 + 0.5) * w - mx, sy = (-stV.y * 0.5 + 0.5) * h - my;
        const d = sx * sx + sy * sy;
        if (d < bd) { bd = d; best = m; }
      }
      return best;
    }

    // 地标同样走屏幕空间就近判定
    const mkV = new THREE.Vector3();
    function pickMark(mx, my) {
      let best = null, bd = 17 * 17;
      const w = window.innerWidth, h = window.innerHeight;
      for (let i = 0; i < markPicks.length; i++) {
        const m = markPicks[i];
        mkV.copy(m.userData.pickPos).project(camera);
        if (mkV.z > 1 || mkV.z < -1) continue;
        const sx = (mkV.x * 0.5 + 0.5) * w - mx, sy = (-mkV.y * 0.5 + 0.5) * h - my;
        const d = sx * sx + sy * sy;
        if (d < bd) { bd = d; best = m; }
      }
      return best;
    }

    function updateHover(ev) {
      let hit = null, isExp = false, isMark = false;

      if (stationGroup.visible) hit = pickStation(ev.clientX, ev.clientY);
      if (!hit && markGroup.visible) {
        const mk = pickMark(ev.clientX, ev.clientY);
        if (mk) { hit = mk; isMark = true; }
      }
      if (!hit) {
        const o = pickExpedition(ev.clientX, ev.clientY);
        if (o) { hit = o.core; isExp = true; }
      }

      if (hovered && hovered !== hit) {
        if (hovered.userData.hoverK !== undefined) {
          hovered.userData.hoverK = 1;
          hovered.material.emissiveIntensity = hovered.userData.selected ? 0.45 : (hovered.userData.hit ? 0.35 : 0);
        } else if (hovered.userData.landmark) {
          hovered.scale.set(11, 11, 1);
        }
      }
      hovered = hit;
      if (hit && hit.userData.hoverK !== undefined) {
        hit.userData.hoverK = 1.14;
        hit.material.emissiveIntensity = hit.userData.selected ? 0.45 : 0.3;
      } else if (hit && hit.userData.landmark) {
        hit.scale.set(14.5, 14.5, 1);
      }
      if (hit) {
        if (isExp) {
          tooltip.textContent = hit.userData.expedition.name;
        } else if (isMark) {
          tooltip.textContent = hit.userData.landmark.name;
        } else {
          const s = hit.userData.station;
          tooltip.textContent = (s.name_cn ? s.name_cn + " · " : "") + s.name;
        }
        tooltip.style.left = (ev.clientX + 15) + "px";
        tooltip.style.top = (ev.clientY - 9) + "px";
        tooltip.style.display = "block";
        renderer.domElement.style.cursor = "pointer";
      } else {
        tooltip.style.display = "none";
        renderer.domElement.style.cursor = "grab";
      }
    }
    renderer.domElement.addEventListener("pointermove", updateHover);

    let downPos = null;
    renderer.domElement.addEventListener("pointerdown", function (ev) {
      fly = null;                       // 手动拖动时立即中断镜头飞行
      downPos = { x: ev.clientX, y: ev.clientY };
    });
    renderer.domElement.addEventListener("pointerup", function (ev) {
      if (downPos && Math.hypot(ev.clientX - downPos.x, ev.clientY - downPos.y) < 6 && activeTool) {
        const hit = pickTerrain(ev.clientX, ev.clientY);
        if (hit) {
          if (activeTool === "probe") { placeProbe(hit); showProbe(hit); }
          else if (activeTool === "measure") addMeasurePoint(hit);
        }
        downPos = null;
        return;
      }
      if (downPos && Math.hypot(ev.clientX - downPos.x, ev.clientY - downPos.y) < 5 && hovered) {
        if (hovered.userData.expedition) showExpedition(hovered.userData.expedition);
        else if (hovered.userData.landmark) showLandmark(hovered.userData.landmark);
        else selectStation(hovered.userData.station, false);
      }
      downPos = null;
    });

    // ---------- 叠加层 ----------
    const scalebar = document.getElementById("scalebar");
    const compass = document.getElementById("compassDial");
    const pA = new THREE.Vector3(), pB = new THREE.Vector3();
    const BAR_M = 500000;

    function project(v) {
      const p = v.clone().project(camera);
      return { x: (p.x * 0.5 + 0.5) * window.innerWidth, y: (-p.y * 0.5 + 0.5) * window.innerHeight, z: p.z };
    }

    function updateOverlays() {
      const w = window.innerWidth, h = window.innerHeight;
      pA.set(-worldW * 0.30, -worldH * 0.30, 0).project(camera);
      pB.set(-worldW * 0.30 + BAR_M * unitsPerM, -worldH * 0.30, 0).project(camera);
      const sx = (pB.x - pA.x) * 0.5 * w, sy = -(pB.y - pA.y) * 0.5 * h;
      scalebar.style.width = Math.max(16, Math.min(220, Math.hypot(sx, sy))) + "px";
      pA.set(0, 0, 0).project(camera);
      pB.set(0, 100, 0).project(camera);
      const nx = (pB.x - pA.x) * 0.5 * w, ny = -(pB.y - pA.y) * 0.5 * h;
      compass.style.transform = "rotate(" + Math.atan2(nx, -ny) + "rad)";

      // 站点标签（按优先级做简单避让，避免重叠成一团）
      const showLabels = tgStations.checked;
      const placed = [];
      const order = labelEls.slice().sort(function (a, b) {
        const ha = a.station && stHitSet[a.station.name] ? 20 : 0;
        const hb = b.station && stHitSet[b.station.name] ? 20 : 0;
        return (b.pri + hb) - (a.pri + ha);
      });
      order.forEach(function (l) {
        const hit = !!(l.station && stHitSet[l.station.name]);
        l.el.classList.toggle("hit", hit);
        if (!showLabels) { l.el.style.display = "none"; return; }
        const p = project(l.pos);
        if (p.z > 1 || p.z < -1) { l.el.style.display = "none"; return; }
        for (let i = 0; i < placed.length; i++) {
          if (Math.abs(placed[i].x - p.x) < 88 && Math.abs(placed[i].y - p.y) < 15) {
            l.el.style.display = "none"; return;
          }
        }
        placed.push(p);
        l.el.style.display = "";
        // 取整像素，避免标签在亚像素位置抖动
        l.el.style.transform = "translate(-50%,-100%) translate(" + Math.round(p.x) + "px," + Math.round(p.y - 9) + "px)";
      });

      // 地标标签：与重点站标签共用避让
      const showMarks = tgMarks.checked;
      markLabelEls.forEach(function (l) {
        if (!showMarks) { l.el.style.display = "none"; return; }
        const p = project(l.pos);
        if (p.z > 1 || p.z < -1) { l.el.style.display = "none"; return; }
        for (let i = 0; i < placed.length; i++) {
          if (Math.abs(placed[i].x - p.x) < 92 && Math.abs(placed[i].y - p.y) < 15) {
            l.el.style.display = "none"; return;
          }
        }
        placed.push(p);
        l.el.style.display = "";
        l.el.style.transform = "translate(-50%,-100%) translate(" + Math.round(p.x) + "px," + Math.round(p.y - 9) + "px)";
      });

      // 探险节点标签
      expObjs.forEach(function (o) {
        if (!o.on) return;
        o.waypoints.forEach(function (w) {
          if (!w.mesh.visible) { w.el.style.display = "none"; return; }
          const p = project(w.pos);
          if (p.z > 1 || p.z < -1) { w.el.style.display = "none"; return; }
          w.el.style.display = "";
          w.el.style.transform = "translate(-50%,-50%) translate(" + Math.round(p.x) + "px," + Math.round(p.y - 14) + "px)";
        });
      });
    }
    refreshOverlays = updateOverlays;

    renderer.setAnimationLoop(function () {
      if (fly) {
        const k = Math.min(1, (performance.now() - fly.t0) / fly.dur);
        const e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
        camera.position.lerpVectors(fly.p0, fly.p1, e);
        controls.target.lerpVectors(fly.q0, fly.q1, e);
        if (k >= 1) { fly = null; writeHash(); }
      }
      if (focusTarget && controls.target.distanceTo(focusTarget) > 0.5) {
        controls.target.lerp(focusTarget, 0.08);
      }
      controls.update();
      // 站标随距离收敛尺寸：远处保持可辨识，拉近后不会变成巨大建筑
      for (let i = 0; i < stationPicks.length; i++) {
        const sp = stationPicks[i];
        const d = camera.position.distanceTo(sp.position);
        const k = Math.min(1.32, Math.max(0.85, d / 1250)) * sp.userData.hoverK;
        sp.scale.setScalar(k);
        if (sp.userData.blob) sp.userData.blob.scale.setScalar(sp.userData.blob.userData.blobBase * k);
      }
      // 路线播放：按进度逐段显现，播放头沿路径前进
      const now = performance.now();
      // 海面涌浪与浮冰漂移
      seaTime.value = now * 0.001;
      // 浮冰沿极地环流做小幅往返漂移，幅度控制在十几公里内，不会漂离岸线
      ice.rotation.z = Math.sin(now * 0.000021) * 0.004;
      for (let i = 0; i < expObjs.length; i++) {
        const o = expObjs[i];
        if (o.playing) {
          const p = Math.min(1, (now - o.t0) / o.dur);
          o.progress = p;
          if (p >= 1) { o.playing = false; o.progress = 1; updatePlayButtons(); }
          applyExpState(o);
        }
        if (o.head.visible) {
          const d = camera.position.distanceTo(o.head.position);
          const k = Math.min(1.7, Math.max(0.55, d / 1300));
          o.head.scale.set(22 * k, 22 * k, 1);
        }
      }
      // 相机静止时跳过高开销的 HTML 标签布局，只在有变化时重排
      const me = camera.matrixWorld.elements;
      const camSig = me[12].toFixed(2) + "," + me[13].toFixed(2) + "," + me[14].toFixed(2) + "," +
        me[0].toFixed(3) + "," + me[1].toFixed(3) + "," + me[2].toFixed(3);
      if (overlaysDirty || camSig !== lastCamSig) {
        const now = performance.now();
        // 自动环绕时相机每帧都在动，但标签无需 60 帧重排，降到约 15 Hz
        if (overlaysDirty || !controls.autoRotate || fly || now - lastOverlayT > 70) {
          updateOverlays();
          lastCamSig = camSig;
          overlaysDirty = false;
          lastOverlayT = now;
        }
      }
      renderer.render(scene, camera);

      // 帧率采样：连续两个窗口低于 42 fps 才降档，连续三个窗口高于 58 fps 才升档
      if (!document.hidden) {
        fpsFrames++;
        const nowQ = performance.now();
        if (nowQ - fpsT >= 1600) {
          const fps = fpsFrames * 1000 / (nowQ - fpsT);
          fpsFrames = 0; fpsT = nowQ;
          if (fps < 42) { fpsLow++; fpsHigh = 0; }
          else if (fps > 58) { fpsHigh++; fpsLow = 0; }
          else { fpsLow = 0; fpsHigh = 0; }
          if (fpsLow >= 2 && prCur > 1.0) {
            prCur = Math.max(1.0, prCur - 0.15);
            renderer.setPixelRatio(prCur);
            renderer.setSize(window.innerWidth, window.innerHeight);
            fpsLow = 0;
          } else if (fpsHigh >= 3 && prCur < prMax - 0.01) {
            prCur = Math.min(prMax, prCur + 0.1);
            renderer.setPixelRatio(prCur);
            renderer.setSize(window.innerWidth, window.innerHeight);
            fpsHigh = 0;
          }
        }
      }
    });

    window.addEventListener("resize", function () {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      layoutStations();
      expObjs.forEach(function (o) {
        o.halo.material.uniforms.uRes.value.set(window.innerWidth, window.innerHeight);
        o.core.material.uniforms.uRes.value.set(window.innerWidth, window.innerHeight);
      });
    });

    try { applyHash(); } catch (e) { console.warn("恢复分享状态失败", e); }
    setLoad(100, "完成");
    setTimeout(function () { document.getElementById("loading").classList.add("hidden"); }, 160);
  }).catch(function (err) {
    if (loadText) loadText.textContent = "数据载入失败：" + err.message;
    if (loadSub) loadSub.textContent = "请确认 data.js 与页面在同一目录，并刷新重试";
    if (loadFill) loadFill.style.background = "#e06a5a";
    console.error(err);
  });
})();

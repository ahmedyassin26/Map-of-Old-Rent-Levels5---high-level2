ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:32635").setExtent([665725.054830, 3383436.697792, 875327.239923, 3494317.696397]);
var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 0.500000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format__1 = new ol.format.GeoJSON();
var features__1 = format__1.readFeatures(json__1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32635'});
var jsonSource__1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__1.addFeatures(features__1);
var lyr__1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__1, 
                style: style__1,
                popuplayertitle: 'المحافظات',
                interactive: false,
                title: '<img src="styles/legend/_1.png" /> المحافظات'
            });
var format_GOVERNORATE_2 = new ol.format.GeoJSON();
var features_GOVERNORATE_2 = format_GOVERNORATE_2.readFeatures(json_GOVERNORATE_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32635'});
var jsonSource_GOVERNORATE_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_GOVERNORATE_2.addFeatures(features_GOVERNORATE_2);
var lyr_GOVERNORATE_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_GOVERNORATE_2, 
                style: style_GOVERNORATE_2,
                popuplayertitle: 'GOVERNORATE',
                interactive: false,
                title: '<img src="styles/legend/GOVERNORATE_2.png" /> GOVERNORATE'
            });
var format_BASE_MAP_FINAL_3 = new ol.format.GeoJSON();
var features_BASE_MAP_FINAL_3 = format_BASE_MAP_FINAL_3.readFeatures(json_BASE_MAP_FINAL_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32635'});
var jsonSource_BASE_MAP_FINAL_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BASE_MAP_FINAL_3.addFeatures(features_BASE_MAP_FINAL_3);
var lyr_BASE_MAP_FINAL_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BASE_MAP_FINAL_3, 
                style: style_BASE_MAP_FINAL_3,
                popuplayertitle: 'BASE_MAP_FINAL',
                interactive: false,
    title: 'BASE_MAP_FINAL<br />\
    <img src="styles/legend/BASE_MAP_FINAL_3_0.png" /> sea<br />\
    <img src="styles/legend/BASE_MAP_FINAL_3_1.png" /> فراغات<br />' });
var format_FATA_FINAL4_4 = new ol.format.GeoJSON();
var features_FATA_FINAL4_4 = format_FATA_FINAL4_4.readFeatures(json_FATA_FINAL4_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32635'});
var jsonSource_FATA_FINAL4_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_FATA_FINAL4_4.addFeatures(features_FATA_FINAL4_4);
var lyr_FATA_FINAL4_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_FATA_FINAL4_4, 
                style: style_FATA_FINAL4_4,
                popuplayertitle: 'FATA_FINAL4',
                interactive: true,
                title: '<img src="styles/legend/FATA_FINAL4_4.png" /> FATA_FINAL4'
            });
var format_STREETS_5 = new ol.format.GeoJSON();
var features_STREETS_5 = format_STREETS_5.readFeatures(json_STREETS_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32635'});
var jsonSource_STREETS_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_STREETS_5.addFeatures(features_STREETS_5);
var lyr_STREETS_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_STREETS_5, 
                style: style_STREETS_5,
                popuplayertitle: 'STREETS',
                interactive: false,
                title: '<img src="styles/legend/STREETS_5.png" /> STREETS'
            });
var format_BOUNDARIES_FINAL_6 = new ol.format.GeoJSON();
var features_BOUNDARIES_FINAL_6 = format_BOUNDARIES_FINAL_6.readFeatures(json_BOUNDARIES_FINAL_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32635'});
var jsonSource_BOUNDARIES_FINAL_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BOUNDARIES_FINAL_6.addFeatures(features_BOUNDARIES_FINAL_6);
var lyr_BOUNDARIES_FINAL_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BOUNDARIES_FINAL_6, 
                style: style_BOUNDARIES_FINAL_6,
                popuplayertitle: 'BOUNDARIES_FINAL',
                interactive: false,
                title: '<img src="styles/legend/BOUNDARIES_FINAL_6.png" /> BOUNDARIES_FINAL'
            });

lyr_GoogleSatellite_0.setVisible(true);lyr__1.setVisible(true);lyr_GOVERNORATE_2.setVisible(true);lyr_BASE_MAP_FINAL_3.setVisible(true);lyr_FATA_FINAL4_4.setVisible(true);lyr_STREETS_5.setVisible(true);lyr_BOUNDARIES_FINAL_6.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr__1,lyr_GOVERNORATE_2,lyr_BASE_MAP_FINAL_3,lyr_FATA_FINAL4_4,lyr_STREETS_5,lyr_BOUNDARIES_FINAL_6];
lyr__1.set('fieldAliases', {'OBJECTID_1': 'OBJECTID_1', 'Name': 'Name', 'OBJECTID': 'OBJECTID', 'Shape_Le_1': 'Shape_Le_1', 'Shape_Area': 'Shape_Area', 'GOV_CODE': 'GOV_CODE', });
lyr_GOVERNORATE_2.set('fieldAliases', {'OBJECTID_1': 'OBJECTID_1', 'OBJECTID': 'OBJECTID', 'Shape_Leng': 'Shape_Leng', 'Shape_Le_1': 'Shape_Le_1', 'Shape_Area': 'Shape_Area', });
lyr_BASE_MAP_FINAL_3.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'SubSection': 'SubSection', 'صورة': 'صورة', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_FATA_FINAL4_4.set('fieldAliases', {'نوع': 'مستوى الإيجار القديم', 'الحي': 'اسم الحي', 'نص_اع': 'حدود المنطقة كما ورد في القرار', 'اعلان': 'اعلان', 'وصف': 'وصف', });
lyr_STREETS_5.set('fieldAliases', {'name_ar': 'name_ar', });
lyr_BOUNDARIES_FINAL_6.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'SubSection': 'SubSection', 'Shape_Leng': 'Shape_Leng', });
lyr__1.set('fieldImages', {'OBJECTID_1': 'TextEdit', 'Name': 'TextEdit', 'OBJECTID': 'TextEdit', 'Shape_Le_1': 'TextEdit', 'Shape_Area': 'TextEdit', 'GOV_CODE': 'TextEdit', });
lyr_GOVERNORATE_2.set('fieldImages', {'OBJECTID_1': 'TextEdit', 'OBJECTID': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Le_1': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_BASE_MAP_FINAL_3.set('fieldImages', {'OBJECTID': 'TextEdit', 'SubSection': 'TextEdit', 'صورة': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_FATA_FINAL4_4.set('fieldImages', {'نوع': 'TextEdit', 'الحي': 'TextEdit', 'نص_اع': 'TextEdit', 'اعلان': 'ExternalResource', 'وصف': 'TextEdit', });
lyr_STREETS_5.set('fieldImages', {'name_ar': 'TextEdit', });
lyr_BOUNDARIES_FINAL_6.set('fieldImages', {'OBJECTID': 'TextEdit', 'SubSection': 'TextEdit', 'Shape_Leng': 'TextEdit', });
lyr__1.set('fieldLabels', {'OBJECTID_1': 'no label', 'Name': 'no label', 'OBJECTID': 'no label', 'Shape_Le_1': 'no label', 'Shape_Area': 'no label', 'GOV_CODE': 'no label', });
lyr_GOVERNORATE_2.set('fieldLabels', {'OBJECTID_1': 'no label', 'OBJECTID': 'no label', 'Shape_Leng': 'no label', 'Shape_Le_1': 'no label', 'Shape_Area': 'no label', });
lyr_BASE_MAP_FINAL_3.set('fieldLabels', {'OBJECTID': 'no label', 'SubSection': 'no label', 'صورة': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', });
lyr_FATA_FINAL4_4.set('fieldLabels', {'نوع': 'inline label - visible with data', 'الحي': 'inline label - visible with data', 'نص_اع': 'inline label - always visible', 'اعلان': 'no label', 'وصف': 'no label', });
lyr_STREETS_5.set('fieldLabels', {'name_ar': 'no label', });
lyr_BOUNDARIES_FINAL_6.set('fieldLabels', {'OBJECTID': 'no label', 'SubSection': 'no label', 'Shape_Leng': 'no label', });
lyr_BOUNDARIES_FINAL_6.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});
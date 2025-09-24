var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &nbsp &middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });

        var lyr_OSMStandard_1 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &nbsp &middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_KL_Wards_2 = new ol.format.GeoJSON();
var features_KL_Wards_2 = format_KL_Wards_2.readFeatures(json_KL_Wards_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_KL_Wards_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KL_Wards_2.addFeatures(features_KL_Wards_2);
var lyr_KL_Wards_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KL_Wards_2, 
                style: style_KL_Wards_2,
                popuplayertitle: 'KL_Wards',
                interactive: true,
                title: '<img src="styles/legend/KL_Wards_2.png" /> KL_Wards'
            });

lyr_GoogleSatellite_0.setVisible(true);lyr_OSMStandard_1.setVisible(true);lyr_KL_Wards_2.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_OSMStandard_1,lyr_KL_Wards_2];
lyr_KL_Wards_2.set('fieldAliases', {'District': 'District', 'LSGD': 'LSGD', 'Ward_Name': 'Ward_Name', 'Ward_No': 'Ward_No', 'population': 'population', });
lyr_KL_Wards_2.set('fieldImages', {'District': 'TextEdit', 'LSGD': 'TextEdit', 'Ward_Name': 'TextEdit', 'Ward_No': 'TextEdit', 'population': 'TextEdit', });
lyr_KL_Wards_2.set('fieldLabels', {'District': 'inline label - always visible', 'LSGD': 'inline label - always visible', 'Ward_Name': 'inline label - always visible', 'Ward_No': 'inline label - always visible', 'population': 'no label', });
lyr_KL_Wards_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});
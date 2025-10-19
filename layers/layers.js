var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_2_1 = new ol.format.GeoJSON();
var features_2_1 = format_2_1.readFeatures(json_2_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_2_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_2_1.addFeatures(features_2_1);
var lyr_2_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_2_1, 
                style: style_2_1,
                popuplayertitle: 'Каштан 2',
                interactive: true,
                title: '<img src="styles/legend/2_1.png" /> Каштан 2'
            });
var format_kashtany_ob_3857r_2 = new ol.format.GeoJSON();
var features_kashtany_ob_3857r_2 = format_kashtany_ob_3857r_2.readFeatures(json_kashtany_ob_3857r_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_kashtany_ob_3857r_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_kashtany_ob_3857r_2.addFeatures(features_kashtany_ob_3857r_2);
var lyr_kashtany_ob_3857r_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_kashtany_ob_3857r_2, 
                style: style_kashtany_ob_3857r_2,
                popuplayertitle: 'kashtany_ob_3857r',
                interactive: true,
                title: '<img src="styles/legend/kashtany_ob_3857r_2.png" /> kashtany_ob_3857r'
            });

lyr_OSMStandard_0.setVisible(true);lyr_2_1.setVisible(true);lyr_kashtany_ob_3857r_2.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_2_1,lyr_kashtany_ob_3857r_2];
lyr_2_1.set('fieldAliases', {'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_kashtany_ob_3857r_2.set('fieldAliases', {'Name': 'Name', 'descriptio': 'descriptio', 'timestamp': 'timestamp', 'Comment': 'Comment', 'Territoria': 'Territoria', 'Microryon': 'Microryon', 'B_26_09': 'B_26_09', 'B_29_09': 'B_29_09', 'B_30_09': 'B_30_09', 'B_01_10': 'B_01_10', 'B_02_10': 'B_02_10', 'B_03_10': 'B_03_10', 'B_05_10': 'B_05_10', 'B_04_10': 'B_04_10', });
lyr_2_1.set('fieldImages', {'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', });
lyr_kashtany_ob_3857r_2.set('fieldImages', {'Name': '', 'descriptio': '', 'timestamp': '', 'Comment': '', 'Territoria': '', 'Microryon': '', 'B_26_09': '', 'B_29_09': '', 'B_30_09': '', 'B_01_10': '', 'B_02_10': '', 'B_03_10': '', 'B_05_10': '', 'B_04_10': '', });
lyr_2_1.set('fieldLabels', {'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_kashtany_ob_3857r_2.set('fieldLabels', {'Name': 'no label', 'descriptio': 'no label', 'timestamp': 'no label', 'Comment': 'no label', 'Territoria': 'no label', 'Microryon': 'no label', 'B_26_09': 'no label', 'B_29_09': 'no label', 'B_30_09': 'no label', 'B_01_10': 'no label', 'B_02_10': 'no label', 'B_03_10': 'no label', 'B_05_10': 'no label', 'B_04_10': 'no label', });
lyr_kashtany_ob_3857r_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});
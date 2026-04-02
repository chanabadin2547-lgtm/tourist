var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_dataset_tr_03_latitude1_1 = new ol.format.GeoJSON();
var features_dataset_tr_03_latitude1_1 = format_dataset_tr_03_latitude1_1.readFeatures(json_dataset_tr_03_latitude1_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_dataset_tr_03_latitude1_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_dataset_tr_03_latitude1_1.addFeatures(features_dataset_tr_03_latitude1_1);
var lyr_dataset_tr_03_latitude1_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_dataset_tr_03_latitude1_1, 
                style: style_dataset_tr_03_latitude1_1,
                popuplayertitle: 'dataset_tr_03_latitude-1',
                interactive: true,
                title: '<img src="styles/legend/dataset_tr_03_latitude1_1.png" /> dataset_tr_03_latitude-1'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_dataset_tr_03_latitude1_1.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_dataset_tr_03_latitude1_1];
lyr_dataset_tr_03_latitude1_1.set('fieldAliases', {'อำเภอ': 'อำเภอ', 'สถานที่': 'สถานที่', 'ละติจูด': 'ละติจูด', 'ลองจิจูด': 'ลองจิจูด', 'หมายเหตุ': 'หมายเหตุ', });
lyr_dataset_tr_03_latitude1_1.set('fieldImages', {'อำเภอ': 'TextEdit', 'สถานที่': 'TextEdit', 'ละติจูด': 'TextEdit', 'ลองจิจูด': 'TextEdit', 'หมายเหตุ': 'TextEdit', });
lyr_dataset_tr_03_latitude1_1.set('fieldLabels', {'อำเภอ': 'no label', 'สถานที่': 'no label', 'ละติจูด': 'no label', 'ลองจิจูด': 'no label', 'หมายเหตุ': 'no label', });
lyr_dataset_tr_03_latitude1_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});
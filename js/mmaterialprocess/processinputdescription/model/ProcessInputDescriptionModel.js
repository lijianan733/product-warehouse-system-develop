/**
 * Created by nan on 2021/12/1.
 */
Ext.define('CGP.mmaterialprocess.processinputdescription.model.ProcessInputDescriptionModel', {
    extend: 'Ext.data.Model',
    idProperty: '_id',
    fields: [
        {
            name: 'description',
            type: 'string'
        },
        {
            name: '_id',
            type: 'string'
        },
        {
            name: 'clazz',
            type: 'string',
            defaultValue: 'com.qpp.qris.eds.domain.loss.ProcessInputDescription'
        },
        {
            name: 'characters',
            type: 'array'
        },
        {//从characters中抽取的输入物料特征
            name: 'MMUPathCharacter',
            type: 'array',
            convert: function (value, record) {
                var rawData = record.raw;
                if (rawData) {
                    var MMUPathCharacter = [];
                    var MMURtObjectCharacter = [];
                    for (var i = 0; i < rawData.characters.length; i++) {
                        var item = rawData.characters[i];
                        if (item.clazz == 'com.qpp.qris.eds.domain.loss.MMURtObjectCharacter') {
                            MMURtObjectCharacter = item;
                        }
                        if (item.clazz == 'com.qpp.qris.eds.domain.loss.MMUPathCharacter') {
                            MMUPathCharacter = item;
                        }
                    }
                    return MMUPathCharacter;
                }
            }
        },
        {//从characters中抽取的rtObject特征
            name: 'MMURtObjectCharacter',
            type: 'array',
            convert: function (value, record) {
                var rawData = record.raw;
                if (rawData) {
                    var MMUPathCharacter = [];
                    var MMURtObjectCharacter = [];
                    for (var i = 0; i < rawData.characters.length; i++) {
                        var item = rawData.characters[i];
                        if (item.clazz == 'com.qpp.qris.eds.domain.loss.MMURtObjectCharacter') {
                            MMURtObjectCharacter = item;
                        }
                        if (item.clazz == 'com.qpp.qris.eds.domain.loss.MMUPathCharacter') {
                            MMUPathCharacter = item;
                        }
                    }
                    return MMURtObjectCharacter;
                }
            }
        }

    ],
    proxy: {
        url: mBomApiPath + 'api/processInputDescriptions',
        type: 'uxrest',
        reader: {
            type: 'json',
            root: 'data'
        }
    }
})

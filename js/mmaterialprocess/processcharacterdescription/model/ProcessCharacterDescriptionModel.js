/**
 * Created by nan on 2021/7/21
 */

Ext.define("CGP.mmaterialprocess.processcharacterdescription.model.ProcessCharacterDescriptionModel", {
    extend: 'Ext.data.Model',
    idProperty: '_id',
    fields: [
        {
            name: '_id',
            type: 'string'
        },
        {
            name: 'idReference',
            type: 'string',
            convert: function (value, record) {
                return record.get('_id');
            }
        },
        {
            name: 'descriptionInputs',
            type: 'array'
        }, {
            name: 'description',
            type: 'string'
        }, {
            name: 'characters',
            type: 'array'
        }, {
            name: 'clazz',
            type: 'string',
        },
        {
            name: 'type',
            type: 'string',
            convert: function (value, record) {
                var characters = record.raw.characters;
                if (characters && characters.length > 0) {
                    if (characters[0] && characters[0].clazz == 'com.qpp.qris.eds.domain.dbom.characters.SingleProcessTechCharacter') {
                        return 'single';
                    } else {
                        return 'multi';
                    }
                }else{
                    return 'multi';
                }
            }
        }
    ],
    proxy: {
        type: 'uxrest',
        url: mBomApiPath + 'api/eds/management/processdescriptions/',
        reader: {
            type: 'json',
            root: 'data'
        }
    }
});
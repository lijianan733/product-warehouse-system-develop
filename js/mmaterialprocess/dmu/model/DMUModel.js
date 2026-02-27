/**
 * Created by nan on 2020/3/12.
 */
Ext.define('CGP.mmaterialprocess.dmu.model.DMUModel', {
    extend: 'Ext.data.Model',
    idProperty: '_id',
    fields: [
        {
            name: '_id',
            type: 'string'
        },
        {
            name: 'description',
            type: 'string'
        },
        {
            name: 'clazz',
            type: 'string',
            defaultValue: 'com.qpp.qris.eds.domain.dbom.material.DMU'
        },
        {//工序特征信息，当个或者多个
            name: 'connector',
            type: 'object'
        },
        {//rtObject特征信息
            name: 'rtObjectCharacters',
            type: 'array'
        },
        {
            name: 'type',
            type: 'string',
            convert: function (value, record) {
                var connector = record.get('connector');
                if (connector) {
                    var clazz = connector.clazz;
                    if (clazz == 'com.qpp.qris.eds.domain.dbom.material.DMUAndProcessConnector') {
                        return 'single';
                    } else {
                        return 'multi'
                    }
                } else {
                    return 'single'
                }
            }
        }

    ],
    proxy: {
        type: 'uxrest',
        url: mBomApiPath + 'api/eds/management/dmu',
        reader: {
            type: 'json',
            root: 'data'
        }
    }
})

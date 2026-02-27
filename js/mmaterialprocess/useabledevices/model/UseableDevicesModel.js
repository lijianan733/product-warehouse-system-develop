/**
 * Created by nan on 2019/12/13.
 */
Ext.define('CGP.mmaterialprocess.useabledevices.model.UseableDevicesModel', {
    extend: 'Ext.data.Model',
    idProperty: '_id',
    fields: [
        {
            name: '_id',
            type: 'string'
        }, {
            name: 'code',
            type: 'string'
        }, {
            name: 'clazz',
            type: 'string',
            defaultValue: 'com.qpp.qris.eds.domain.device.Device'
        },
        {
            name: 'idReference',
            type: 'string',
            convert: function (value, record) {
                return record.get('_id');
            }
        }
    ],
    proxy : {
        type : 'uxrest',
        url: mBomApiPath + 'api/eds/devices/',
        reader:{
            type:'json',
            root:'data'
        }
    }
})

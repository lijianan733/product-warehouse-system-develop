/**
 * Created by nan on 2019/12/13.
 */
Ext.define('CGP.mmaterialprocess.useabledevices.store.UseableDevicesStore', {
    extend: 'Ext.data.Store',
    requires: ['CGP.mmaterialprocess.useabledevices.model.UseableDevicesModel'],
    model: 'CGP.mmaterialprocess.useabledevices.model.UseableDevicesModel',
    remoteSort: false,
    pageSize: 25,
    proxy: {
        type: 'uxrest',
        url: mBomApiPath + 'api/eds/devices/',
        reader: {
            type: 'json',
            root: 'data.content'
        }
    },
    autoLoad: true
});

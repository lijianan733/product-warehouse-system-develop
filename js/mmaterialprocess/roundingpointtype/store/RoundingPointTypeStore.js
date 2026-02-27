/**
 * Created by nan on 2020/3/10.
 */
Ext.define('CGP.mmaterialprocess.roundingpointtype.store.RoundingPointTypeStore', {
    extend: 'Ext.data.Store',
    requires: ['CGP.mmaterialprocess.roundingpointtype.model.RoundingPointTypeModel'],
    model: 'CGP.mmaterialprocess.roundingpointtype.model.RoundingPointTypeModel',
    pageSize: 25,
    proxy: {
        type: 'uxrest',
        url: mBomApiPath + 'api/eds/roundtypes',
        reader: {
            type: 'json',
            root: 'data.content'
        }
    },
    autoLoad: true
})

/**
 * Created by nan on 2020/3/10.
 */
Ext.define('CGP.mmaterialprocess.roundingpointtype.model.RoundingPointTypeModel', {
    extend: 'Ext.data.Model',
    idProperty: '_id',
    fields: [{
        name: '_id',
        type: 'string'
    }, {
        name: 'name',
        type: 'string'
    }, {
        name: 'description',
        type: 'string'
    }, {
        name: 'clazz',
        type: 'string'
    }, {
        name: 'idReference',
        type: 'string',
        convert: function (value,record) {
            return record.getId();
        }}],
    proxy: {
        //appendId:false,
        type: 'uxrest',
        url: mBomApiPath + 'api/eds/roundtypes',
        reader: {
            type: 'json',
            root: 'data'
        }
    }
})

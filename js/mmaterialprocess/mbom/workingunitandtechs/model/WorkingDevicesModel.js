/**
 * Created by shirley on 2021/6/21.
 */
Ext.define('CGP.mmaterialprocess.workingunit.model.WorkingDevicesModel',{
    extend:'Ext.data.Model',
    idProperty:"_id",
    fields:[{
        name:'_id',
        type:'string'
    },{
        name:'clazz',
        type:'string'
    },
        {
        name:'code',
        type: 'string'
    },{
        name:'idCode',
            type: 'string',
            convert:function (v,record){
            return record.data._id+'('+record.data.code+')';
            }
        }],
    proxy: {
        url: mBomApiPath + 'api/eds/devices',
        type: 'uxrest',
        reader: {
            type: 'json',
            root: 'data'
        }
    }
})
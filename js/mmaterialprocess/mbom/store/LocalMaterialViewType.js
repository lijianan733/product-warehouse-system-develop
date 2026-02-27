Ext.define("CGP.mmaterialprocess.mbom.store.LocalMaterialViewType",{
    extend : 'Ext.data.Store',
    model: 'CGP.mmaterialprocess.mbom.model.MaterialViewType',
    autoSync : true,
    proxy : {
        type : 'memory'
    },
    sorters : [{
        property : 'id',
        direction : 'ASC'
    }],
    listeners : {
        update: function(me,record, operation,modifiedFieldNames, eopts){
            me.sort("id",'ASC');
        }
    }
});
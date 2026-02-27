Ext.define("CGP.mmaterialprocess.mbom.store.BomItem",{
    extend : 'Ext.data.Store',
    model: 'CGP.mmaterialprocess.mbom.model.BomItem',
    autoSync : true,
    proxy : {
        type : 'memory'
    },
    sorters : [{
        property : '_id',
        direction : 'ASC'
    }],
    listeners : {
        update: function(me,record, operation,modifiedFieldNames, eopts){
            me.sort("_id",'ASC');
        }
    }
});
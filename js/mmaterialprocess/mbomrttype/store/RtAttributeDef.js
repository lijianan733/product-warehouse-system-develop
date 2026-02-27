Ext.define("CGP.mmaterialprocess.mbomrttype.store.RtAttributeDef",{

    extend : 'Ext.data.Store',
    requires : ['CGP.mmaterialprocess.mbomrttype.model.RtAttributeDef'],

    model : 'CGP.mmaterialprocess.mbomrttype.model.RtAttributeDef',
    groupField: 'belongsToParent',
    proxy: {
        type: 'memory'
    },
    sorters : [
        {
            property : 'depth',
            direction : 'ASC'
        }/*,{
            property : 'sortOrder',
            direction : 'ASC'
        }*/],
    listeners : {
        update: function(me,record, operation,modifiedFieldNames, eopts){
            me.sort('depth','ASC');
            //me.sort("sortOrder",'ASC');
        }
    }
});
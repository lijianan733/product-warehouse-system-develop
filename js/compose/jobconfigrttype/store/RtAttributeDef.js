Ext.define("CGP.compose.jobconfigrttype.store.RtAttributeDef",{

    extend : 'Ext.data.Store',
    requires : ['CGP.compose.jobconfigrttype.model.RtAttributeDef'],

    model : 'CGP.compose.jobconfigrttype.model.RtAttributeDef',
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

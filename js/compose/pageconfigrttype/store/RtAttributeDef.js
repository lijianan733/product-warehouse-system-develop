Ext.define("CGP.compose.pageconfigrttype.store.RtAttributeDef",{

    extend : 'Ext.data.Store',
    requires : ['CGP.compose.pageconfigrttype.model.RtAttributeDef'],

    model : 'CGP.compose.pageconfigrttype.model.RtAttributeDef',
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

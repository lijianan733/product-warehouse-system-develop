Ext.define("CGP.compose.pageconfigrtattribute.store.AttributesOptions",{
    extend : 'Ext.data.Store',
    requires : ["CGP.compose.pageconfigrtattribute.model.AttributesOptions"] ,

    model : 'CGP.compose.pageconfigrtattribute.model.AttributesOptions',
    autoSync : true,
    proxy : {
        type : 'memory'
    },
    sorters : [{
        property : 'sortOrder',
        direction : 'ASC'
    }],
    listeners : {
        update: function(me,record, operation,modifiedFieldNames, eopts){
            me.sort("sortOrder",'ASC');
        }
    }
});

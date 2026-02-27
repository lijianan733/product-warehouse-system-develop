Ext.define("CGP.compose.jobconfigrtattribute.store.AttributesOptions",{
    extend : 'Ext.data.Store',
    requires : ["CGP.compose.jobconfigrtattribute.model.AttributesOptions"] ,

    model : 'CGP.compose.jobconfigrtattribute.model.AttributesOptions',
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

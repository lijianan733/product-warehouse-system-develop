Ext.define("CGP.mmaterialprocess.mbomrtattribute.store.AttributesOptions",{
    extend : 'Ext.data.Store',
    requires : ["CGP.mmaterialprocess.mbomrtattribute.model.AttributesOptions"] ,

    model : 'CGP.mmaterialprocess.mbomrtattribute.model.AttributesOptions',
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

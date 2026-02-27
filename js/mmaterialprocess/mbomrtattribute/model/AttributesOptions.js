Ext.define("CGP.mmaterialprocess.mbomrtattribute.model.AttributesOptions",{
    extend : 'Ext.data.Model',

    fields: [{
        name: 'displayValue',
        type: 'string'
    }, {
        name: 'sortOrder',
        type: 'int',
        useNull:true
    }, 'name',"value"]
});
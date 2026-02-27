Ext.define('CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.model.MmtPathExModel', {
    extend: 'Ext.data.Model',
    fields: [
        {
            name: 'paths',
            type: 'object'
        },
        {
            name: 'pathFilters',
            type: 'array',
            convert: function (value) {
                if(Ext.isEmpty(value)){
                    return []
                }else{
                    return value;
                }
            }
        }
    ]
});

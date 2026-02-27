Ext.define("CGP.compose.jobconfigrtattribute.store.ValueType",{
    extend: "Ext.data.Store",
    fields: [
        'code'
        ],
    proxy: {
        type:'uxrest',
        url:composingPath + 'api/rtAttributeDefs/valueTypes',
        reader:{
            type:'stringreader',
            root:'data'
        }
    },
    autoLoad: true
})

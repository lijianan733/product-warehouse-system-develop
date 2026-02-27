Ext.define("CGP.compose.jobconfigrtattribute.store.ArrayType",{
    extend: "Ext.data.Store",
    //idProperty : 'code',
    fields: [
        'code'
    ],
    proxy: {
        type:'uxrest',
        url:composingPath + 'api/rtAttributeDefs/arrayTypes',
        reader:{
            type:'stringreader',
            root:'data'
        }
    },
    autoLoad: true
})

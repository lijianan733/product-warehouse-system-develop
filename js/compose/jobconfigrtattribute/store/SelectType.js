Ext.define("CGP.compose.jobconfigrtattribute.store.SelectType",{
    extend: "Ext.data.Store",
    fields: [
        'code'
        ],
    proxy: {
        type:'uxrest',
        url:composingPath + 'api/rtAttributeDefs/selectTypes',
        reader:{
            type:'stringreader',
            root:'data'
        }
    },
    autoLoad: true
})

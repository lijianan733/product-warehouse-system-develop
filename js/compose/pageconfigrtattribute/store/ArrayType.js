Ext.define("CGP.compose.pageconfigrtattribute.store.ArrayType",{
    extend: "Ext.data.Store",
    //idProperty : 'code',
    fields: [
        'code'
    ],
    proxy: {
        type:'uxrest',
        url:composingPath + 'api/pageConfigs/rtAttributeDefs/arrayTypes',
        reader:{
            type:'stringreader',
            root:'data'
        }
    },
    autoLoad: true
})

Ext.define("CGP.compose.pageconfigrtattribute.store.SelectType",{
    extend: "Ext.data.Store",
    fields: [
        'code'
        ],
    proxy: {
        type:'uxrest',
        url:composingPath + 'api/pageConfigs/rtAttributeDefs/selectTypes',
        reader:{
            type:'stringreader',
            root:'data'
        }
    },
    autoLoad: true
})

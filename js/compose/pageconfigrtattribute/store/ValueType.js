Ext.define("CGP.compose.pageconfigrtattribute.store.ValueType",{
    extend: "Ext.data.Store",
    fields: [
        'code'
        ],
    proxy: {
        type:'uxrest',
        url:composingPath + 'api/pageConfigs/rtAttributeDefs/valueTypes',
        reader:{
            type:'stringreader',
            root:'data'
        }
    },
    autoLoad: true
})

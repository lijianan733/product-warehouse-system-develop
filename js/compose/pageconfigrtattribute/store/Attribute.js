Ext.define("CGP.compose.pageconfigrtattribute.store.Attribute",{

    extend : 'Ext.data.Store',
    requires : ['CGP.compose.pageconfigrtattribute.model.Attribute'],

    model : 'CGP.compose.pageconfigrtattribute.model.Attribute',
    proxy:{
        type:'uxrest',
        url:composingPath + 'api/pageConfigs/rtAttributeDefs',
        reader:{
            type:'json',
            root:'data.content'
        }
    },
    autoLoad:true
});

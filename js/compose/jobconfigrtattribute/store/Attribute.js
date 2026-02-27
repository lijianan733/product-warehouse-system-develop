Ext.define("CGP.compose.jobconfigrtattribute.store.Attribute",{

    extend : 'Ext.data.Store',
    requires : ['CGP.compose.jobconfigrtattribute.model.Attribute'],

    model : 'CGP.compose.jobconfigrtattribute.model.Attribute',
    proxy:{
        type:'uxrest',
        url:composingPath + 'api/rtAttributeDefs',
        reader:{
            type:'json',
            root:'data.content'
        }
    },
    autoLoad:true
});

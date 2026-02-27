Ext.define("CGP.compose.jobconfigrttype.store.AllAttribute",{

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

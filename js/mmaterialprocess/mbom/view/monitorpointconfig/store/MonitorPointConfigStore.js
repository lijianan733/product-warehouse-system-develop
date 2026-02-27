Ext.define("CGP.mmaterialprocess.mbom.view.monitorpointconfig.store.MonitorPointConfigStore",{

    extend : 'Ext.data.Store',
    model : 'CGP.mmaterialprocess.mbom.view.monitorpointconfig.model.MonitorPointConfigModel',
    proxy:{
        type:'uxrest',
        url:mBomApiPath + 'api/eds/mmMonitorPointConfigs',
        reader:{
            type:'json',
            root:'data.content'
        }
    },
    autoLoad:true
});
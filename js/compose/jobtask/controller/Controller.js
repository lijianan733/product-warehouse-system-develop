Ext.define('CGP.compose.jobtask.controller.Controller', {

    setStatus:function (record,store){
        var url = composingPath + 'api/jobTasks/'+record.get('_id')+'/execution';
        var method = "PUT";

        Ext.Ajax.request({
            url : url,
            method : method,
            headers : {
                Authorization: 'Bearer '+ Ext.util.Cookies.get('token')
            },
            //jsonData : jsonData,
            success : function(response,options){
                var resp = Ext.JSON.decode(response.responseText);
                if(resp.success){
                    Ext.Msg.alert(i18n.getKey('info'),i18n.getKey('trigger')+i18n.getKey('retry')+i18n.getKey('success'))
                    store.reload();
                }else{
                    Ext.Msg.alert(i18n.getKey('info'),i18n.getKey('saveFailure')+resp.data.message)
                }
            },
            failure : function(response,options){
                var object = Ext.JSON.decode(response.responseText);
                Ext.Msg.alert(i18n.getKey('info'),i18n.getKey('saveFailure') + object.data.message);
            },
            callback : function(){
            }
        });
    }
})
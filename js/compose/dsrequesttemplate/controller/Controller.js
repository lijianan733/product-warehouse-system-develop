/**
 * Created by admin on 2019/4/10.
 */
Ext.define("CGP.compose.dsrequesttemplate.controller.Controller",{
    addPageTemplateConfigWin:function(items, editTab, mask){
        var me = this, method = "POST",url;
        Ext.Array.each(items, function (item) {
            var jsonData ;
            if(!Ext.isEmpty(item)&& typeof item === 'string') {
                try {
                    jsonData = JSON.parse(item);
                } catch(e) {
                    Ext.Msg.alert(i18n.getKey('prompt'),i18n.getKey('illlegal json'));
                    mask.hide();// error in the above string (in this case, yes)!
                    return;
                }
            }
            else{
                jsonData=item;
            }
            url = adminPath + 'api/dynamicsize/requesttemplates';
            if(editTab.createOrEdit=='edit'&& jsonData._id){
                method = "PUT";
                url = url+"/"+jsonData._id;
            }

            Ext.Ajax.request({
                url : url,
                method : method,
                headers : {
                    Authorization: 'Bearer '+ Ext.util.Cookies.get('token')
                },
                jsonData : jsonData,
                success : function(response,options){
                    var resp = Ext.JSON.decode(response.responseText);
                    if(resp.success){
                        mask.hide();
                        editTab.createOrEdit='edit';
                        editTab.editModel.data=resp.data;
                        var topEditTab = top.Ext.getCmp('tabs').getComponent('compose/dsrequesttemplate_edit');
                        topEditTab.setTitle(i18n.getKey('edit') + i18n.getKey('dsrequesttemplate')+'('+resp.data._id+')');
                        Ext.Msg.alert(i18n.getKey('info'),i18n.getKey('saveSuccess'),function(){
                        });
                    }else{
                        mask.hide();
                        Ext.Msg.alert(i18n.getKey('info'),i18n.getKey('saveFailure')+resp.data.message)
                    }
                },
                failure : function(response,options){
                    var object = Ext.JSON.decode(response.responseText);
                    Ext.Msg.alert(i18n.getKey('info'),i18n.getKey('saveFailure') + object.data.message);
                },
                callback : function(){
                    mask.hide();
                }
            });
        });
    }

});
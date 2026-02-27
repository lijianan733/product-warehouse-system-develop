/**
 * Created by admin on 2019/4/10.
 */
Ext.define("CGP.compose.dsurltemplate.controller.Controller",{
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
            url = adminPath + 'api/dynamicsize/urltemplates';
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
                        var topEditTab = top.Ext.getCmp('tabs').getComponent('compose/dsurltemplate_edit');
                        topEditTab.setTitle(i18n.getKey('edit') + i18n.getKey('dsurltemplate')+'('+resp.data._id+')');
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
    },

    /**
     *placeHolderVariable 编辑窗口
     * @param grid
     * @param recorde current recorde
     */
    variableWind: function (grid, recorde) {
        var isEdit = !Ext.isEmpty(recorde);
        var win = Ext.create("Ext.window.Window", {
            itemId: "windowVariable",
            title: isEdit?i18n.getKey('edit'):i18n.getKey('create') + i18n.getKey('variable'),
            modal: true,
            bodyPadding: 10,
            width: 500,
            height: 350,
            layout: 'fit',
            items: [
                Ext.create('CGP.compose.dsurltemplate.view.VariableEdit', {
                    itemId: 'itemForm',
                    data: !Ext.isEmpty(recorde) ? recorde.data : null
                })
            ],
            bbar: ['->',
                {
                    xtype: 'button',
                    text: i18n.getKey('confirm'),
                    iconCls: 'icon_agree',
                    handler: function (btn) {
                        var wind = btn.ownerCt.ownerCt;
                        var formComp = wind.getComponent('itemForm');
                        if (formComp.getForm().isValid()) {
                            var data = formComp.getValue();
                            if (isEdit) {
                                //var rc = grid.getSelectionModel().getSelected();
                                for (var key in data) {
                                    if (key != '_id') {
                                        //recData[key]=data[key];
                                        recorde.set(key, data[key])
                                    }
                                }
                            }
                            else {
                                grid.store.add(data)
                            }
                            wind.close();
                        }
                    }
                },
                {
                    xtype: 'button',
                    text: i18n.getKey('cancel'),
                    iconCls: 'icon_cancel',
                    handler: function (btn) {
                        btn.ownerCt.ownerCt.close();
                    }
                }]
        });
        win.show();
    }
});
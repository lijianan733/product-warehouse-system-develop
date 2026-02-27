Ext.define('CGP.product.view.productconfig.productdesignconfig.view.UserDesignExportConfig',{
    extend: 'Ext.window.Window',
    modal: true,
    layout: 'fit',
    initComponent: function(){
        var me = this;

        me.title = i18n.getKey('用户上传定制文档导出配置');
        var form = {
            xtype: 'form',
            border: false,
            padding: '10 10 0 10',
            header: false,
            items: [{
                xtype: 'textfield',
                itemId: 'directory',
                name: 'directory',
                disabled: true,
                hidden: true
            },{
                xtype: 'textfield',
                itemId: 'printType',
                name: 'printType',
                allowBlank: true,
                fieldLabel: i18n.getKey('printType'),
                value: me.printType
            },{
                xtype: 'textfield',
                itemId: 'designView',
                name: 'designView',
                allowBlank: false,
                fieldLabel: i18n.getKey('customFaces')+i18n.getKey('name'),
                value: me.designView || me.pmvtName
            }]
        };
        me.items= [form];
        me.bbar = ['->',{
            xtype: 'button',
            text: i18n.getKey('confirm'),
            handler: function(){
                var form = this.ownerCt.ownerCt.down('form');
                var data = {};
                data = form.getValues();
                data._id = me._id;
                data.clazz = 'com.qpp.composing.domain.design.UserDesignDistributeConfig';
                data.materialViewType = me.pmvt;
                if(form.isValid()){
                    me.saveData(data,data._id);
                }
            }
        },{
            xtype: 'button',
            text: i18n.getKey('cancel'),
            handler: function(){
                me.close();
            }
        }];
        me.callParent(arguments);
    },
    saveData: function (data,id){
        var me = this;
        var mask = me.setLoading();
        Ext.Ajax.request({
            url: composingPath + 'api/userDesignDistribute/' + id,
            method: 'PUT',
            headers: {Authorization: 'Bearer ' + Ext.util.Cookies.get('token')},
            //async: false,
            jsonData: data,
            success: function (rep) {
                var response = Ext.JSON.decode(rep.responseText);
                if (response.success) {
                    mask.hide();
                    Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('saveSuccess'));
                } else {
                    mask.hide();
                    Ext.Msg.alert('提示', '请求失败！' + response.data.message);
                }
            },
            failure: function (resp) {
                mask.hide();
                var response = Ext.JSON.decode(resp.responseText);
                Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
            }
        });
    }
});

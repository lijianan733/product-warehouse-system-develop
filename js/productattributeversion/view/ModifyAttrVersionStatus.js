Ext.Loader.syncRequire([
    'CGP.product.view.productconfig.view.SelectBomConfigGridCombo'
]);
Ext.define('CGP.productattributeversion.view.ModifyAttrVersionStatus', {
    extend: 'Ext.window.Window',


    width: 500,
    modal: true,
    layout: 'fit',
    autoShow: true,
    bodyStyle: 'padding:10px',
    initComponent: function () {
        var me = this;
        me.getProductConfig(me.productId);
        me.title = i18n.getKey('修改属性版本状态');
        var statusData = [{
            name: 'RELEASE',
            value: 'RELEASE'
        }, {
            name: 'TEST',
            value: 'TEST'
        }, {
            name: 'DRAFT',
            value: 'DRAFT'
        }]
        if(me.currentStatus == 'TEST'){
            statusData = [{
                name: '草稿',
                value: 'DRAFT'
            },{
                name: '正式',
                value: 'RELEASE'
            }]
        }else if(me.currentStatus == 'DRAFT'){
            statusData = [{
                name: '测试',
                value: 'TEST'
            }]
        }
        var statusStore = Ext.create('Ext.data.Store', {
            proxy: {
                type: 'memory'
            },
            fields: [
                {
                    name: 'name',
                    type: 'string'
                }, {
                    name: 'value',
                    type: 'string'
                }
            ],
            data: statusData
        })
        me.bbar = ['->', {
            xtype: 'button',
            text: i18n.getKey('confirm'),
            itemId: 'modify',
            iconCls: 'icon_agree',
            handler: function () {
                if (me.form.isValid()) {
                    var data = {productId: me.productId};
                    me.form.items.each(function (item) {
                        if(item.xtype == 'select_bomconfig_gridcombo'){
                            data[item.name] = [];
                            Ext.Array.each(item.diyGetValue(),function (bom,index){
                                data[item.name].push(bom.id);
                            })
                        }else{
                            data[item.name] = item.getValue();
                        }
                    });
                    me.modifyStatus(me.attributeVersionId,data);
                }
            }
        }];
        var form = {
            xtype: 'form',
            border: false,
            items: [{
                xtype: 'combo',
                itemId: 'targetStatus',
                name: 'targetStatus',
                editable: false,
                allowBlank: false,
                fieldLabel: i18n.getKey('target') + i18n.getKey('status'),
                displayField: 'name',
                valueField: 'value',
                width: 380,
                store: statusStore,
                queryMode: 'local',
                msgTarget: 'side'
            }, {
                xtype: 'select_bomconfig_gridcombo',
                name: 'bomIds',
                allowBlank: true,
                itemId: 'bomIds',
                productConfigId: me.productConfigId,
                attributeVersionId: me.attributeVersionId
            }]
        };
        me.items = [form];
        me.callParent(arguments);
        me.form = me.down('form');

    },
    modifyStatus: function (attrVersionId, data) {
        var win = this;
        var loadMask = win.setLoading(true);
        Ext.Ajax.request({
            url: adminPath + 'api/versionProductAttributes/'+attrVersionId+'/update/status ',
            jsonData: data,
            method: 'POST',
            headers: {Authorization: 'Bearer ' + Ext.util.Cookies.get('token')},
            success: function (resp) {
                loadMask.hide();
                var response = Ext.JSON.decode(resp.responseText);
                if (response.success == true) {
                    Ext.Msg.alert('提示', '修改成功！', function closeWin() {
                        win.attributeVersionStore.loadPage(win.attributeVersionStore.currentPage);
                        win.close();
                    });
                } else {
                    Ext.Msg.alert('提示', '修改失败，错误信息:' + response.data.message);
                }
            },
            failure: function (resp) {
                loadMask.hide();
                var response = Ext.JSON.decode(resp.responseText);
                Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
            }
        });
    },
    getProductConfig: function (productId) {
        var win = this;
        var productConfigId;
        Ext.Ajax.request({
            url: adminPath + 'api/productConfigs/products/'+ productId,
            method: 'GET',
            async: false,
            headers: {Authorization: 'Bearer ' + Ext.util.Cookies.get('token')},
            success: function (resp) {
                var response = Ext.JSON.decode(resp.responseText);
                if (response.success == true) {
                    productConfigId = response.data.id;
                    win.productConfigId = productConfigId;
                } else {
                    Ext.Msg.alert('提示', '获取产品配置报错！' + response.data.message);
                }
            },
            failure: function (resp) {
                var response = Ext.JSON.decode(resp.responseText);
                Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
            }
        });
    }
})

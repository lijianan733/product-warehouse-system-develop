/**
 * commwindow
 * @Author: miao
 * @Date: 2021/11/3
 */
Ext.define("CGP.product.view.productconfig.productbomconfig.MbomAuditAndDistributeWin", {
    extend: "Ext.window.Window",
    title: null,
    modal: true,
    bodyPadding: 10,
    layout: 'fit',
    width: 500,
    isView: false,//true显示确认按钮
    data: null,//要初始化的表单数据
    receiver: null,
    confirmHandler: null,//确认按钮事件
    initComponent: function () {
        var me = this;

        me.items =[
            {
                xtype: 'form',
                itemId: 'wform',
                border: 0,
                items: [{
                    xtype: 'checkboxgroup',
                    fieldLabel: i18n.getKey('允许自动审核的Mbom类型'),
                    // Arrange radio buttons into two columns, distributed vertically
                    columns: 2,
                    itemId: 'autoConfirmed',
                    vertical: true,
                    items: [
                        { boxLabel: 'PS', name: 'autoConfirmed', inputValue: 'PS' },
                        { boxLabel: 'OEM', name: 'autoConfirmed', inputValue: 'OEM'}
                    ]
                },{
                    xtype: 'checkboxgroup',
                    fieldLabel: i18n.getKey('允许自动分配的Mbom类型'),
                    // Arrange radio buttons into two columns, distributed vertically
                    columns: 2,
                    itemId: 'autoDistributed',
                    vertical: true,
                    items: [
                        { boxLabel: 'PS', name: 'autoDistributed', inputValue: 'PS' },
                        { boxLabel: 'OEM', name: 'autoDistributed', inputValue: 'OEM'}
                    ]
                }],
                listeners: {
                    afterrender: {
                        fn: function (comp) {
                            var wind = comp.ownerCt;
                            if (wind.data) {
                                comp.setValue(wind.data);
                            }
                        }, single: true
                    }
                }
            }
        ];
        me.bbar = ['->',{
            xtype: 'button',
            text: i18n.getKey('confirm'),
            iconCls: 'icon_agree',
            handler: me.confirmHandler || function (btn) {
                var window = btn.ownerCt.ownerCt;
                var formComp = window.getComponent('wform');
                var autoConfirmedComp = me.form.getComponent('autoConfirmed');
                var value = formComp.getValues();
                var resultVaule = me.transformValue(value,me.smtId);
                me.setAutoConfirmed(me.smtId,resultVaule.autoConfirmed);
                me.setAutoDistributed(me.smtId,resultVaule.autoDistributed);
                //Ext.Msg.alert('提示','保存成功！');
                ///todo: get wform data
                //window.close();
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
        me.callParent(arguments);
        me.form = me.down('panel');
        me.getAutoDistributed(me.smtId);
        me.getAutoConfirmed(me.smtId);
    },
    getAutoConfirmed: function (smtId){
        var me = this;
        Ext.Ajax.request({
            url: mBomApiPath + 'api/eds/productMaterialsRelationship/smts/'+smtId+'/autoConfirmed',
            method: 'GET',
            headers: {Authorization: 'Bearer ' + Ext.util.Cookies.get('token')},
            success: function (res) {
                var response = Ext.JSON.decode(res.responseText);
                var success = response.success;
                if (success == true) {
                    var valueArr = [];
                    Ext.Array.each(response.data,function (item){
                        valueArr.push(item.bomType);
                    })
                    me.form.getComponent('autoConfirmed').setValue({autoConfirmed: valueArr});
                } else {
                    Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
                }
            },
            failure: function (resp) {
                var response = Ext.JSON.decode(resp.responseText);
                Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
            }
        })
    },
    getAutoDistributed: function (smtId){
        var me = this;
        Ext.Ajax.request({
            url: mBomApiPath + 'api/eds/productMaterialsRelationship/smts/'+smtId+'/autoDistributed',
            method: 'GET',
            headers: {Authorization: 'Bearer ' + Ext.util.Cookies.get('token')},
            success: function (res) {
                var response = Ext.JSON.decode(res.responseText);
                var success = response.success;
                if (success == true) {
                    var valueArr = [];
                    Ext.Array.each(response.data,function (item){
                        valueArr.push(item.bomType);
                    })
                    me.form.getComponent('autoDistributed').setValue({autoDistributed: valueArr});
                } else {
                    Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
                }
            },
            failure: function (resp) {
                var response = Ext.JSON.decode(resp.responseText);
                Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
            }
        })

    },
    setAutoConfirmed: function (smtId,data){
        Ext.Array.each(data,function (item){
            Ext.Ajax.request({
                url: mBomApiPath + 'api/eds/productMaterialsRelationship/smts/'+smtId+'/autoConfirmed?bomType='+item.bomType + '&isAutoConfirmed=true',
                method: 'PUT',
                async: false,
                headers: {Authorization: 'Bearer ' + Ext.util.Cookies.get('token')},
                success: function (res) {
                    var response = Ext.JSON.decode(res.responseText);
                    var success = response.success;
                    if (success == true) {
                        Ext.Msg.alert('提示','保存成功！');
                    } else {
                        Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
                    }
                },
                failure: function (resp) {
                    var response = Ext.JSON.decode(resp.responseText);
                    Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
                }
            })
        })
    },
    setAutoDistributed: function (smtId,data){
        Ext.Array.each(data,function (item){
            Ext.Ajax.request({
                url: mBomApiPath + 'api/eds/productMaterialsRelationship/smts/'+smtId+'/autoDistributed?bomType='+item.bomType + '&isAutoDistributed=true',
                method: 'PUT',
                async: false,
                headers: {Authorization: 'Bearer ' + Ext.util.Cookies.get('token')},
                success: function (res) {
                    var response = Ext.JSON.decode(res.responseText);
                    var success = response.success;
                    if (success == true) {
                        Ext.Msg.alert('提示','保存成功！');
                    } else {
                        Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
                    }
                },
                failure: function (resp) {
                    var response = Ext.JSON.decode(resp.responseText);
                    Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
                }
            })
        })
    },
    transformValue: function (value,smtId){
        var result = {autoDistributed: [],autoConfirmed: []};
        if(Ext.isArray(value.autoConfirmed)){
            Ext.Array.each(value.autoConfirmed,function (item){
                result.autoConfirmed.push({
                    smtId: smtId,
                    isAutoConfirmed: true,
                    bomType: item
                })
            })
        }else{
            result.autoConfirmed.push({
                smtId: smtId,
                isAutoConfirmed: true,
                bomType: value.autoConfirmed
            })
        }
        if(Ext.isArray(value.autoDistributed)){
            Ext.Array.each(value.autoDistributed,function (item){
                result.autoDistributed.push({
                    smtId: smtId,
                    isAutoDistributed: true,
                    bomType: item
                })
            })
        }else{
            result.autoDistributed.push({
                smtId: smtId,
                isAutoDistributed: true,
                bomType: value.autoDistributed
            })
        }
        return result;
    }

});

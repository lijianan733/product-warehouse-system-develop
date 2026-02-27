/**
 * Created by nan on 2019/4/23.
 */
Ext.define('CGP.mmaterialprocess.umuinstance.controller.Controller', {
    saveValue: function () {

    },
    /**
     *     获取到指定物料的详情
     */
    getMMDetail: function (mmId) {
        var materialDetail = null;
        Ext.Ajax.request({
            url: mBomApiPath + 'api/eds/materialDTOs/' + mmId,
            method: 'GET',
            async: false,
            headers: {
                Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
            },
            success: function (response) {
                var responseMessage = Ext.JSON.decode(response.responseText);
                if (responseMessage.success) {
                    materialDetail = responseMessage.data.material;

                } else {
                    Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                }
            },
            failure: function (response) {
                var responseMessage = Ext.JSON.decode(response.responseText);
                Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
            }
        });
        return materialDetail;
    },
    searchTech: function () {
        var queries = [];
        var items = this.ownerCt.items.items;
        var store = this.ownerCt.ownerCt.getStore();
        var params = {};
        for (var i = 0; i < items.length; i++) {
            var query = {};
            if (items[i].xtype == 'button')
                continue;
            if (Ext.isEmpty(items[i].value))
                continue;
            query.name = items[i].name;
            if (!Ext.isEmpty(items[i].isLike) && !items[i].isLike) {
                query.value = items[i].getValue();
            } else if (Ext.isEmpty(items[i].isLike) || items[i].isLike) {
                query.value = '%' + items[i].getValue() + '%'
            }
            if (Ext.isNumber(query.value)) {
                query.type = 'number';
            } else {
                query.type = 'string';
            }
            queries.push(query);
        }
        if (queries.length > 0) {
            store.proxy.extraParams = {
                filter: Ext.JSON.encode(queries)
            }
        } else {
            store.proxy.extraParams = null;
        }

        store.loadPage(1);
    },
    clearParams: function () {

        var items = this.ownerCt.items.items;
        var store = this.ownerCt.ownerCt.getStore();

        for (var i = 0; i < items.length; i++) {
            if (items[i].xtype == 'button')
                continue;
            if (Ext.isEmpty(items[i].value))
                continue;
            items[i].setValue('');
        }

        store.proxy.extraParams = null;
    },
    /**
     *获取到指定UMU或BomItem的数据
     */
    competedTreeData: function (UMUId, path) {
        var data = {};
        Ext.Ajax.request({
            url: preApiPath + 'api/prepss/manager/umuInstances/' + UMUId + '/competedTree?path=' + path,
            method: 'GET',
            async: false,
            headers: {
                Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
            },
            success: function (response) {
                var responseMessage = Ext.JSON.decode(response.responseText);
                if (responseMessage.success) {
                    data = responseMessage.data;
                } else {
                    Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                }
            },
            failure: function (response) {
                var responseMessage = Ext.JSON.decode(response.responseText);
                Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
            }
        });
        return data;
    },
    checkUMUIstanceSchema: function (page,recordId) {
        Ext.create('Ext.window.Window', {
            width: 600,
            modal: true,
            title: i18n.getKey('绘图数据'),
            bodyPadding: '20px',
            height: 250,
            items: [
                {
                    fieldLabel: i18n.getKey('绘图方向'),
                    xtype: 'combo',
                    name: 'rankdir',
                    itemId: 'rankdir',
                    width: 530,
                    value: 'BT',
                    editable: false,
                    allowBlank: false,
                    displayField: 'name',
                    valueField: 'value',
                    store: Ext.create('Ext.data.Store', {
                        fields: ['name', 'value'],
                        data: [{name: '由上至下', value: 'TB'}, {
                            name: '由下至上',
                            value: 'BT'
                        }, {name: '由左至右', value: 'LR'}, {name: '由右至左', value: 'RL'}]
                    })
                }
            ],
            bbar: ['->', {
                xtype: 'button',
                text: i18n.getKey('confirm'),
                iconCls: 'icon_agree',
                handler: function (btn) {
                    var rankdirWin = btn.ownerCt.ownerCt;
                    var rankdir = rankdirWin.getComponent('rankdir').getValue();
                    var jsonData = {
                        rankDir: rankdir,
                        directed: true,
                        topUmuInstanceId: recordId
                    };
                    var url = preApiPath + 'api/prepss/umuInstanceDiagrams/byTopUmuInstanceId';
                    var title = i18n.getKey('查看物料结构图');
                    JSCheckBOMSVG(url, title, jsonData);
                    rankdirWin.close();
                }
            }, {
                xtype: 'button',
                text: i18n.getKey('cancel'),
                iconCls: 'icon_cancel',
                handler: function () {
                    this.ownerCt.ownerCt.close();
                }
            }]
        }).show();
    }

})

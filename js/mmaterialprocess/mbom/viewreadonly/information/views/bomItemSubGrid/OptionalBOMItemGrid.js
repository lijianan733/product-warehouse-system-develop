Ext.define("CGP.mmaterialprocess.mbom.viewreadonly.information.views.bomItemSubGrid.OptionalBOMItemGrid", {
    //aa
    extend: "CGP.mmaterialprocess.mbom.viewreadonly.information.views.bomItemSubGrid.BomItemSupGrid",
    constructor: function (config) {
        var me = this;
        me.store = config.gridstore;
        me.setVisible(me.store.getCount());
        me.title = i18n.getKey('bomItem');
        var controller = Ext.create('CGP.mmaterialprocess.mbom.controller.Controller');
        me.callParent(arguments)
    },
    initComponent: function () {
        var me = this;
        me.columns = Ext.Array.merge(me.columns, [
            {
                dataIndex: 'scope',
                text: i18n.getKey('itemMaterial'),
                width: 270,
                sortable: false,
                tdCls: 'vertical-middle',
                itemId: 'scope',
                renderer: function (v, metaData,record) {
                    var value = v['material'].idReference;
                    metaData.tdAttr = 'data-qtip="' + value + '"';
                    var parentId = '';
                    var material = {};
                    Ext.Ajax.request({
                        url: mBomApiPath + 'api/eds/materialDTOs/'+v['material'].idReference,
                        method: 'GET',
                        async: false,
                        headers: {Authorization: 'Bearer ' + Ext.util.Cookies.get('token')},
                        success: function (res) {
                            var responseMessage = Ext.JSON.decode(res.responseText);
                            var data = responseMessage.data;
                            var newData = {};
                            newData = data.material;
                            newData.categories = data.categories;
                            material = data;
                            parentId = '';
                            material.leaf = false;
                            if(material.parent){
                                parentId = material.parent['_id'];
                            }
                            if (responseMessage.success) {
                            } else {
                                Ext.Msg.alert('提示', '请求错误：' + responseMessage.data.message);
                                return;
                            }

                        },
                        failure: function (resp) {
                            var response = Ext.JSON.decode(resp.responseText);
                            Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
                            return;
                        }
                    });
                    return '<a style="text-decoration: none;" onclick="javascript:controller.checkMaterial(' + material['_id'] +','+material.leaf+','+parentId+')" href="#">' + material.name+'<'+material['_id']+'>' + '</a>';
                }
            },
            {
                dataIndex: 'optionalScopes',
                text: i18n.getKey('optionalMaterials'),
                width: 270,
                sortable: false,
                tdCls: 'vertical-middle',
                itemId: 'optionalScopes',
                renderer: function (v, record) {
                    var valueStr = '';
                    if (!Ext.isEmpty(v)) {
                        Ext.Array.each(v, function (item, index) {
                            var parentId = '';
                            var material = {};
                            Ext.Ajax.request({
                                url: mBomApiPath + 'api/eds/materialDTOs/' + item['material'].idReference,
                                method: 'GET',
                                async: false,
                                headers: {Authorization: 'Bearer ' + Ext.util.Cookies.get('token')},
                                success: function (res) {
                                    var responseMessage = Ext.JSON.decode(res.responseText);
                                    var data = responseMessage.data;
                                    var newData = {};
                                    newData = data.material;
                                    newData.categories = data.categories;
                                    material = data;
                                    parentId = '';
                                    if (material.parent) {
                                        parentId = material.parent['idReference'];
                                    }
                                    if (responseMessage.success) {
                                        var value = '<a style="text-decoration: none;" onclick="javascript:controller.checkMaterial(' + material['_id'] + ')" href="#">' + material.name + '<' + material['_id'] + '>' + '</a>' + ',';
                                        if (index / 2 > 0 && index % 2 == 0) {
                                            valueStr += '<br>' + value;
                                        } else {
                                            valueStr += value;
                                        }
                                    } else {
                                        Ext.Msg.alert('提示', '请求错误：' + responseMessage.data.message);
                                        return;
                                    }

                                },
                                failure: function (resp) {
                                    var response = Ext.JSON.decode(resp.responseText);
                                    Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
                                    return;
                                }
                            });
                        });
                    }
                    return valueStr;
                }
            }

        ]);
        me.callParent(arguments);
        /*        me.content = me;
         window.controller = controller;*/
    }

})

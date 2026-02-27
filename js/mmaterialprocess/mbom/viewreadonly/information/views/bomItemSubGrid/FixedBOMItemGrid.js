Ext.define("CGP.mmaterialprocess.mbom.viewreadonly.information.views.bomItemSubGrid.FixedBOMItemGrid", {
    extend: "CGP.mmaterialprocess.mbom.viewreadonly.information.views.bomItemSubGrid.BomItemSupGrid",
    constructor: function (config) {
        var me = this;
        me.store = config.gridstore;
        me.setVisible(me.store.getCount());
        var controller = Ext.create('CGP.mmaterialprocess.mbom.controller.Controller');
        me.callParent(arguments)
    },
    initComponent: function () {
        var me = this;
        me.columns = Ext.Array.merge(me.columns, [
            {
                dataIndex: 'material',
                text: i18n.getKey('itemMaterial'),
                width: 200,
                tdCls: 'vertical-middle',
                itemId: 'itemMaterial',
                renderer: function (v, metaData) {
                    var value = v['idReference'];
                    metaData.tdAttr = 'data-qtip="' + value + '"';
                    var parentId = '';
                    var material = {};
                    Ext.Ajax.request({
                        url: mBomApiPath + 'api/eds/materials/' + v['idReference'],
                        method: 'GET',
                        async: false,
                        headers: {Authorization: 'Bearer ' + Ext.util.Cookies.get('token')},
                        success: function (res) {
                            var responseMessage = Ext.JSON.decode(res.responseText);
                            material = responseMessage.data;
                            parentId = '';
                            material.leaf = false;
                            if (material.parent) {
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
                    return '<a style="text-decoration: none;" onclick="javascript:controller.checkMaterial(' + material['_id'] + ',' + material.leaf + ',' + parentId + ')" href="#">' + material.name + '<' + material['_id'] + '>' + '</a>';
                }
            }
        ]);
        me.callParent(arguments);
        /*        me.content = me;
                window.controller = controller;*/


    }

})

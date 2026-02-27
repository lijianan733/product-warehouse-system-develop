/**
 * Created by nan on 2019/5/6.
 * mmt选择attribute的组件，通过该mmt的RtType
 * 可以知道有哪些attribute可选,
 * 值为attributeName的路径
 */
Ext.define('CGP.mmaterialprocess.mbommapping.view.AttributeSelectField', {
    extend: 'Ext.ux.TreeCombo',
    requires: ['CGP.mmaterialprocess.mbommapping.store.RtAttributeTreeStore'],
    alias: 'widget.attributeselectfield',
    displayField: 'name',
    valueField: 'id',
    treeWidth: 350,
    multiselect: false,//卧槽，是小写的配置
    rtType: null,
    mmtId: null,
    selectChildren: false,
    canSelectFolders: true,
    defaultColumnConfig: [
        {
            xtype: 'treecolumn',
            text: i18n.getKey('name'),
            //tdCls: 'vertical-middle',
            width: 200,
            dataIndex: 'name'
        }
    ],
    initComponent: function () {
        var me = this;
        //获取到mmtId的完整信息
        var mmtData = {};
        Ext.Ajax.request({
            url: mBomApiPath + 'api/eds/materialDTOs/' + me.mmtId,
            method: 'GET',
            async: false,
            headers: {Authorization: 'Bearer ' + Ext.util.Cookies.get('token')},
            success: function (res) {
                var responseMessage = Ext.JSON.decode(res.responseText);
                var data = responseMessage.data;
                var newData = {};
                newData = data.material;
                newData.categories = data.categories;
                data = newData;
                if (responseMessage.success) {
                    mmtData = data;
                } else {
                    Ext.Msg.alert('提示', '请求错误：' + responseMessage.data.message)
                }
            },
            failure: function (resp) {
                var response = Ext.JSON.decode(resp.responseText);
                Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
            }
        });
        if (mmtData.rtType) {
            var rtTypeId = mmtData.rtType.idReference;
            me.store = Ext.create('CGP.mmaterialprocess.mbommapping.store.RtAttributeTreeStore', {
                autoLoad: true,
                root: {
                    _id: rtTypeId
                }
            });
            me.store.on('load', function (store, node, records) {
                Ext.each(records, function (item) {
                    item.set('path', (node.path ? node.path + '.' : '') + item.data.name);
                    item.commit();
                });
            });
        } else {
            me.store = Ext.create('CGP.mmaterialprocess.mbommapping.store.RtAttributeTreeStore', {
                autoLoad: true
            });
        }
        me.callParent();
    }
})

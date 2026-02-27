Ext.onReady(function () {

    var page = Ext.create('Ext.ux.ui.GridPage', {
        i18nblock: i18n.getKey('DyAttributeGroup'),
        block: 'pcsparamsgroup',
        editPage: 'edit.html',
        gridCfg: {
            store: Ext.create("CGP.pcsparamsgroup.store.PCSParamGroupStore"),
            columns: [
                {
                    dataIndex: '_id',
                    text: '编号'
                },
                {
                    dataIndex: 'name',
                    text: '名称'
                },
                {
                    dataIndex: 'description',
                    text: '描述'
                },
                {
                    xtype: 'auto_bread_word_column',
                    dataIndex: 'attributes',
                    flex: 1,
                    text: '属性列表',
                    renderer: function (value, metaData, record) {
                        var result = [];
                        value?.map(function (item) {
                            result.push(item.name + '<' + item.valueType + '>')
                        });
                        return result.toString();
                    }
                },
                {
                    xtype: 'auto_bread_word_column',
                    dataIndex: 'parameters',
                    flex: 1,
                    text: '属性值上下文参数列表',
                    renderer: function (value, metaData, record) {
                        var result = [];
                        value?.map(function (item) {
                            result.push(item.name + '<' + item.valueType + '>')
                        });
                        return result.toString();
                    }
                },
            ]
        },
        filterCfg: {
            items: [
                {
                    name: '_id',
                    xtype: 'numberfield',
                    isLike: false,
                    hideTrigger: true,
                    fieldLabel: i18n.getKey('id'),
                    itemId: 'id'
                },
                {
                    name: 'name',
                    xtype: 'textfield',
                    isLike: false,
                    fieldLabel: i18n.getKey('name'),
                    itemId: 'name'
                },
                {
                    name: 'description',
                    xtype: 'textfield',
                    isLike: false,
                    fieldLabel: i18n.getKey('description'),
                    itemId: 'description'
                },
            ]
        }
    });
});

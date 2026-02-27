/**
 * @author xiu
 * @date 2024/12/6
 */
Ext.define("CGP.material.view.information.views.ComponentPathTreeCombo", {
    extend: "Ext.ux.tree.UxTreeComboHasPaging",
    fieldLabel: i18n.getKey('组件路径'),
    alias: 'widget.componentpathtreecombo',
    displayField: 'name',
    valueField: 'id',
    width: 360,
    editable: false,
    allowBlank: false,
    simpleSelect: true,
    multiselect: false,
    matchFieldWidth: false,
    store: null,
    rootVisible: true,
    defaultColumnConfig: {
        renderer: function (value, metaData, record) {
            if (record.getId()) {
                return value + ' <' + record.getId() + '>'
            }
        }
    },
    extraColumn: [
        {
            text: i18n.getKey('type'),
            flex: 1,
            dataIndex: 'type',
            renderer: function (value, mate, record) {
                var type;
                if (value == 'MaterialSpu') {
                    type = '<div style="color: green">' + i18n.getKey('SMU') + '</div>'
                } else if (value == 'MaterialType') {
                    type = '<div style="color: blue">' + i18n.getKey('SMT') + '</div>'
                }
                return type;
            }
        }
    ],
    // infoUrl: adminPath + 'api/materials/{id}/childNodes?page=1&start=0&limit=1000&_id=' + _id,
    diyGetValue: function () {
        var me = this,
            value = me.getValue(),
            result = me.getRawValue();

        if (recordPath) {
            var recordPath = me.recordPath[value],
                // 转数组 清除数组中空数据 转换为字符串
                result = recordPath.split('/').filter(item => item).join(',')
        }

        return result;
    },
    diySetValue: function (data) {
        if (data) {
            var me = this,
                dataArray = data.split(','),
                result = dataArray[dataArray.length - 1];

            me.setRawValue(data);
        }
    },
    initComponent: function () {
        var me = this;
        me.callParent();
    },
});
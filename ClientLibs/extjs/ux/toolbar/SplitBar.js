/**
 * @Description: 分割条 加上表单所需的空方法
 * @author nan
 * @date 2023/3/10
 */
Ext.define('Ext.ux.toolbar.SplitBar', {
    extend: 'Ext.toolbar.Toolbar',
    alias: 'widget.splitbar',
    border: '0 0 1 0',
    padding: '3px 0 3px 8px',
    title: null,
    getName: function () {
        return '';
    },
    getValue: function () {
    },
    setValue: function () {
    },
    isValid: function () {
        return true;
    },
    initComponent: function () {
        var me = this;
        me.items = me.items || [{
            xtype: 'displayfield',
            value: me.title
        }];
        me.callParent();
    }
})
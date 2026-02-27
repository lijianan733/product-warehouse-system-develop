/**
 * Created by nan on 2019/9/24.
 * 重写BaseField,为所有的field添加提示文本
 */
Ext.define('Ext.ux.override.RowNumberer', {
    override: 'Ext.grid.column.RowNumberer',
    tdCls: 'vertical-middle',
});


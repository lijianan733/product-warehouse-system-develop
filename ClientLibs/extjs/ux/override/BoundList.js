/**
 * Created by nan on 2021/7/5
 */

Ext.define('Ext.ux.override.BoundList', {
    override: 'Ext.view.BoundList',
    titleField: 'title',//这是为view视图添加提示文本,如果组件自己定义了tpl,则无法生效
    initComponent: function () {
        var me = this,
            baseCls = me.baseCls,
            itemCls = me.itemCls;
        me.selectedItemCls = baseCls + '-selected';
        if (me.trackOver) {
            me.overItemCls = baseCls + '-item-over';
        }
        me.itemSelector = "." + itemCls;

        if (me.floating) {
            me.addCls(baseCls + '-floating');
        }
        var titleField = '';
        if (me.pickerField) {
            titleField = me.pickerField.titleField;
        }
        if (!me.tpl) {
            // should be setting aria-posinset based on entire set of data
            // not filtered set
            me.tpl = new Ext.XTemplate(
                '<ul class="' + Ext.plainListCls + '"><tpl for=".">',
                '<li data-qtip="{' + titleField + '}" ext:qtitle="tip" ext:qtip="tip"  role="option" unselectable="on" class="' + itemCls + '">' + me.getInnerTpl(me.displayField) + '</li>',
                '</tpl></ul>'
            );
        } else if (!me.tpl.isTemplate) {
            me.tpl = new Ext.XTemplate(me.tpl);
        }

        if (me.pageSize) {
            me.pagingToolbar = me.createPagingToolbar();
        }

        me.callParent();
    }
})

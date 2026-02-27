/**
 * Created by nan on 2021/7/1
 * 处理删除最后一条数据后，分页显示空白页的问题
 * 如果是空白页，则加载上一页的内容
 *
 */
Ext.define('Ext.ux.override.PagingToolbar', {
    override: 'Ext.toolbar.Paging',
    haveReset: false,
    initComponent: function () {
        var me = this;
        me.callParent();
        me.on('change', function (toolbar, currentData) {
            if (Ext.isEmpty(currentData)) {
                var pageSize = toolbar.store.pageSize;
                //删除记录后当前页为空,不能为第一页
                if (toolbar.store.currentPage > 1) {
                    toolbar.store.loadPage(toolbar.store.currentPage - 1);
                }
            }
        });
    },
})
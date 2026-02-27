/**
 * @author xiu
 * @date 2023/4/24
 */
Ext.define("CGP.materialdescriptioninfo.view.WindowCenterPanel", {
    extend: "Ext.panel.Panel",
    alias: 'widget.centerpanel',
    componentInit: false,
    layout: 'fit',
    newData: null,
    createPath: null,
    selectedPath: null,
    parameterGrid: null,
    parameterGridData: [],
    initComponent: function () {
        var me = this,
            controller = Ext.create('CGP.materialdescriptioninfo.controller.Controller');
        me.callParent();
    },
    refreshData: function (path, recordId) {
        var me = this,
            newData = {},
            parentSelectId = '',
            bomId = JSGetQueryString('bomId'),
            [data, nameData, joinArray, parameterGridDataKey] = [[], [], [], []],
            // 拼接选择路径
            parentPath = me.createPath ? me.createPath + ',' : '',
            selectedPath = [...new Set((parentPath + path).split(','))].join(','),
            controller = Ext.create('CGP.materialdescriptioninfo.controller.Controller');

        // 判断是产品的还是物料的值模板
        if (me.createPath) {
            var arr = me.createPath.split(',');
            // 选中的子id
            parentSelectId = arr[arr.length - 1];
        }
        // 对比选中的路径与数据路径 取出对应路径的数据
        for (var item in me.newData) {
            // item === controller.getPathToId(selectedPath) && (newData = me.newData[item])
            item === selectedPath && (newData = me.newData[item])
        }
        // 参数grid存在时 为了区分在产品级的还是物料级的值模板
        me.parameterGrid && (me.parameterGridData = me.parameterGrid.store.proxy.data)
        me.parameterGridData.forEach(item => parameterGridDataKey.push(item.key));
        for (var item in newData) {
            data.push(item);
            // 产品级的值模板没有parameterGrid本地库 传入 nameData
            nameData.push({name: item});
        }
        // 将parameterGrid里的本地数据与接口请求的可用参数合并
        Ext.Array.merge(data, parameterGridDataKey).forEach(item => {
            // 产品级的值模板有parameterGrid本地库 传入组合后的 joinArray
            joinArray.push({name: item})
        })

        // 根据外层tree选中id删除对应数据的description字段
        parentSelectId === path && joinArray.forEach((item, index) => {
            item.name === 'description' && joinArray.splice(index, 1)
        });

        var grid = Ext.create('CGP.materialdescriptioninfo.view.WindowMaterialInfo', {
            itemId: 'textparameterEditForm',
            title: i18n.getKey('baseInfo'),
            header: {
                hidden: true,
            },
            width: "100%",
            selectedPath: me.selectedPath,
            // 通过外层tree选中的id匹配值模板tree的选中的id 传本地库的store
            // 由于产品级没有外层tree parentSelectId默认为空 传入nameData
            newData: parentSelectId === path ? joinArray : nameData,
        });

        if (!me.componentInit) {
            me.add(grid);
            me.componentInit = true;
        }
    }
});
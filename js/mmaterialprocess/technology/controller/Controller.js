/**
 * Created by nan on 2019/11/12.
 */
Ext.define('CGP.mmaterialprocess.technology.controller.Controller', {

    /**
     * 查看工艺详情
     * @param {Ext.tab.Panel} infoTab 工艺详情TabPanel
     * @param {String} techId 工艺ID
     * @param {Boolean} isLeaf 是否为子节点
     */
    showTechInfo: function (infoTab, techId) {
        Ext.Ajax.request({
            url: mBomApiPath + 'api/eds/technologies/' + techId,
            method: 'GET',
            headers: {Authorization: 'Bearer ' + Ext.util.Cookies.get('token')},
            success: function (res) {
                var responseMessage = Ext.JSON.decode(res.responseText);
                var data = responseMessage.data;
                var newData = data.tech;
                newData.categories = data.categories;
                data = newData;
                if (responseMessage.success) {
                    infoTab.refreshData(data);
                } else {

                    Ext.Msg.alert('提示', '请求错误：' + responseMessage.data.message)
                }
            },
            failure: function (resp) {
                var response = Ext.JSON.decode(resp.responseText);
                Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
            }
        });
    },
    /**
     * 修改工艺信息
     * @param {Object} data 最新的工艺数据
     * @param {Ext.tree.Panel} treePanel 工艺类目树结构视图
     */
    updateTech: function (data, infoTab) {
        var me = this;
        var newData = {
            categories: [],
            tech: {}
        };
        newData.categories = data.categories;
        delete data.categories;
        newData.tech = data;
        data = newData;
        var request = {
            url: mBomApiPath + 'api/eds/technologies/' + data.tech._id,
            method: 'PUT',
            jsonData: data,
            headers: {Authorization: 'Bearer ' + Ext.util.Cookies.get('token')},
            success: function (res) {
                infoTab.el.unmask();
                var responseMessage = Ext.JSON.decode(res.responseText);
                if (responseMessage.success) {
                    Ext.Msg.alert('提示', '修改成功！', function () {
                    });
                } else {
                    Ext.Msg.alert('提示', '请求错误：' + responseMessage.data.message)
                }
            },
            failure: function (resp) {
                infoTab.el.unmask();
                var response = Ext.JSON.decode(resp.responseText);
                Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
            }
        };
        infoTab.el.mask();
        Ext.Ajax.request(request);
    },
    /**
     * 新建一个物料填写信息窗口
     * @param {Object} techlData 新tech的数据
     * @param {Ext.window.Window} selectTypeWin 选择工艺类型的窗口
     * @param {Node} categoryNode 类目节点
     * @param {Ext.window.Window} editWin 编辑窗口
     * @param {Ext.data.Store} gridStore 在工艺类目视图添加工艺时的工艺的store
     */
    newTech: function (techData, infoTab) {
        var data = {
            categories: [],
            tech: {}
        };
        data.categories = techData.categories;
        delete techData.categories;
        data.tech = techData;
        techData = data;
        request = {
            url: mBomApiPath + 'api/eds/technologies',
            method: 'POST',
            jsonData: techData,
            headers: {Authorization: 'Bearer ' + Ext.util.Cookies.get('token')},
            success: function (res) {
                infoTab.el.unmask();
                var responseMessage = Ext.JSON.decode(res.responseText);
                if (responseMessage.success) {
                    var data = responseMessage.data;
                    var newData = data.tech;
                    newData.categories = data.categories;
                    delete data.categories;
                    data = newData;
                    Ext.Msg.alert('提示', i18n.getKey('addsuccessful'), function () {
                        infoTab.editOrNew = 'modify';
                        console.log(data)
                        var tab = top.Ext.getCmp('tabs').getComponent('tech_edit');
                        tab.setTitle('工艺信息(编号：' + data._id + ')');
                        infoTab.refreshData(data);
                    });
                } else {
                    Ext.Msg.alert('提示', '请求错误：' + responseMessage.data.message)
                }
            },
            failure: function (resp) {
                infoTab.el.unmask();
                var response = Ext.JSON.decode(resp.responseText);
                Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
            }
        };
        infoTab.el.mask();
        Ext.Ajax.request(request);
    },
    /**
     *添加routing的children的窗口
     * @param {Ext.data.Store} store 工艺已拥有的children
     * @param {Array} filterData 需要过滤的工艺的ID集合
     */
    addTechs: function (store, filterData, catagory) {
        Ext.create('CGP.mmaterialprocess.technologycategory.view.AddChildTech', {
            existStore: store,
            filterData: filterData,
            category: catagory
        }).show();
    },

    /**
     * 删除工艺
     * @param {string} techId 工艺ID
     * @param {Object} parentNode 删除工艺的父节点
     * @param {Ext.data.TreeStore}treeStore
     * @param {Object} record 是否叶子节点
     * @param {component} infoTab 是否叶子节点
     * @param {Store} gridStore 分页工艺store
     */
    deleteTechnology: function (techId, gridStore) {
        Ext.Msg.confirm('提示', '是否删除该工艺？', callback);

        function callback(id) {
            if (id === 'yes') {
                Ext.Ajax.request({
                    url: mBomApiPath + 'api/eds/technologies/' + techId,
                    method: 'DELETE',
                    headers: {Authorization: 'Bearer ' + Ext.util.Cookies.get('token')},
                    success: function (res) {
                        var responseMessage = Ext.JSON.decode(res.responseText);
                        var data = responseMessage.data;
                        if (responseMessage.success) {
                            Ext.Msg.alert('提示', "删除成功！", function () {
                                gridStore.load();
                            });
                        } else {
                            Ext.Msg.alert('提示', '请求错误：' + responseMessage.data.message)
                        }
                    },
                    failure: function (resp) {
                        var response = Ext.JSON.decode(resp.responseText);
                        Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
                    }
                })
            }
        }
    }
})
